import { z } from 'zod';
import * as market from './market.mjs?v=1.1.0';
import { createApplication, initialState, validateState } from './core.mjs?v=1.1.0';

export const name = 'cn-market';
export const inject = ['connection', 'storageDomain', 'llm', 'tools'];
const path = '/api/cn-market/';
const reads = new Set(['state', 'models', 'search', 'quotes', 'history']);
const writes = new Set(['watch', 'strategy', 'settings', 'analyze']);

export async function bodyJSON(request) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) throw new Error('请使用JSON请求');
  const reader = request.body?.getReader();
  if (!reader) throw new Error('缺少请求正文');
  let size = 0; const pieces = [];
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 256 * 1024) { await reader.cancel(); throw new Error('正文上限256KiB'); }
      pieces.push(value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(size); let offset = 0;
  for (const piece of pieces) { bytes.set(piece, offset); offset += piece.length; }
  const args = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
  if (!args || typeof args !== 'object' || Array.isArray(args)) throw new Error('需要JSON对象');
  return args;
}
export function createResource(app) {
  return async (request, peer) => {
    const reply = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });
    if (peer?.principal?.kind !== 'owner') return reply({ ok: false, error: '仅当前DSH所有者可访问' }, 403);
    const url = new URL(request.url), op = url.pathname.slice(path.length);
    if (!reads.has(op) && !writes.has(op)) return reply({ ok: false, error: '操作不存在' }, 404);
    const method = reads.has(op) ? 'GET' : 'POST';
    if (request.method !== method) return reply({ ok: false, error: '请求方法不支持' }, 405);
    if (method === 'POST') {
      const origin = request.headers.get('origin');
      // DSH bridges authenticated requests against dsh.internal; the real
      // authority is kept in Host. Connection already checks Host and Origin.
      if (origin && new URL(origin).host !== (request.headers.get('host') || url.host)) return reply({ ok: false, error: '拒绝跨站写入' }, 403);
      if (request.headers.get('x-cn-market') !== '1') return reply({ ok: false, error: '缺少本页请求标记' }, 403);
    }
    try {
      const args = method === 'GET' ? Object.fromEntries(url.searchParams) : await bodyJSON(request);
      return reply({ ok: true, value: await app.dispatch(op, args, request.signal) });
    } catch (error) {
      return reply({ ok: false, error: error instanceof Error ? error.message.slice(0, 1000) : '请求失败' }, 400);
    }
  };
}

export function registerRoutes(connection, app) {
  const resource = createResource(app);
  const disposers = [];
  try {
    for (const op of [...reads, ...writes]) {
      disposers.push(connection.fetch.register({
        path: path + op, methods: [reads.has(op) ? 'GET' : 'POST'], requestBody: reads.has(op) ? 'buffered' : 'streaming',
        // Exact Connection fetch routes admit only authenticated owner peers.
        fetch: request => resource(request, connection.browserPeer),
      }));
    }
  } catch (error) {
    for (const dispose of disposers.reverse()) void dispose();
    throw error;
  }
  return async () => { for (const dispose of disposers.reverse()) await dispose(); };
}

export async function transportHealth(connection, signal, writeProbe = false) {
  const handler = connection.createSharedFetchHandler('/api');
  const results = {};
  let state;
  for (const op of ['state', 'models']) {
    const response = await handler.fetch(new Request(`http://dsh.internal${path}${op}`, { signal }), connection.browserPeer);
    const json = await response.json();
    if (!response.ok || json.ok !== true) throw new Error(`页面通道 ${op} 失败：${response.status}`);
    if (op === 'state') state = json.value;
    results[op] = op === 'models' ? { status: response.status, count: json.value.length } : { status: response.status, watchlist: json.value.watchlist.length, strategies: json.value.strategies.length };
  }
  if (writeProbe) {
    // Re-save only the existing model; the probe must not change user selection.
    const response = await handler.fetch(new Request(`http://dsh.internal${path}settings`, {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-cn-market': '1' },
      body: JSON.stringify({ model: state.model }), signal,
    }), connection.browserPeer);
    const json = await response.json();
    if (!response.ok || json.ok !== true) throw new Error(`页面保存通道失败：${response.status} ${json.error || ''}`);
    results.settings = { status: response.status, selectionPreserved: JSON.stringify(json.value.model) === JSON.stringify(state.model) };
  }
  return { ok: true, value: results };
}

export async function apply(ctx) {
  const domain = await ctx.storageDomain.open({ name: 'cn_market', version: 1, layout: 'single', tables: {}, global: {
    initial: initialState(), schema: z.custom(value => { try { validateState(value); return true; } catch { return false; } }),
  } });
  const app = createApplication({ storage: domain.global, market, llm: ctx.llm });
  ctx.effect(() => async () => { await app.drain(); await domain.close(); });
  ctx.effect(() => registerRoutes(ctx.connection, app));
  ctx.effect(() => ctx.tools.register({
    name: 'cn_market', description: '国内A股/ETF研究：搜索、自选与成本、文档策略、DSH模型选择和研究分析。与13亿天才游戏页面共用状态；不连接券商，不发单。分析可将所选标的成本与策略发给指定DSH模型。',
    parameters: {
      type: 'object', properties: {
        op: { type: 'string', enum: [...reads, ...writes, 'health'] },
        args: { type: 'object', description: 'state/models 无参数；search:{q}; quotes:{ids:[sh600000]}; history:{id}; watch:{action:add,item:{id,name,type}} / {action:remove,id} / {action:cost,id,cost,quantity}; strategy:{action:add,title,content} / {action:select|remove,id}; settings:{model:null|{provider,model}}; analyze:{id,strategyId,model:null|{provider,model}}', additionalProperties: true },
      }, required: ['op'], additionalProperties: false,
    },
    output: { schema: { type: 'object', additionalProperties: true }, render: (_args, result) => [{ type: 'text', text: JSON.stringify(result) }] },
    timeoutMs: 240000,
    async execute(input, exec) {
      if (input.op === 'health') return transportHealth(ctx.connection, exec.signal, input.args?.writeProbe === true);
      return { ok: true, value: await app.dispatch(input.op, input.args ?? {}, exec.signal) };
    },
  }));
}
