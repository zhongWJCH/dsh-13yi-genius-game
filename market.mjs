const SEARCH_SOURCE = '东方财富';
const QUOTE_SOURCE = '腾讯行情';
const HISTORY_SOURCE = '东方财富';
const MAX_BATCH = 100;
const REQUEST_TIMEOUT_MS = 8_000;
const HISTORY_LIMIT = 120;
const SHANGHAI_CLOCK = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Shanghai', dateStyle: 'short', timeStyle: 'medium', hourCycle: 'h23',
});

export function instrument(value) {
  if (typeof value !== 'string') return null;
  const id = value.trim().toLowerCase();
  const match = /^(sh|sz|bj)(\d{6})$/.exec(id);
  if (!match) return null;
  const [, prefix, code] = match;
  const etf = prefix === 'sh' ? /^(51|52|56|58)/.test(code) : prefix === 'sz' && /^159/.test(code);
  const stock = prefix === 'sh' ? /^(60|68)/.test(code)
    : prefix === 'sz' ? /^(00|30)/.test(code)
      : /^(43|8[2378]|920)/.test(code);
  return stock || etf ? { id, code, exchange: prefix.toUpperCase(), type: etf ? 'etf' : 'stock' } : null;
}

function requireInstrument(value) {
  const item = instrument(value);
  if (!item) throw new Error('请输入境内 A 股或 ETF 的标识，例如 sh600000、sz159915、bj920002。');
  return item;
}

async function request(fetchMarket, url, source, operation, decode, signal) {
  const label = `${source}${operation}`;
  try {
    const response = await fetchMarket(url, {
      redirect: 'error', signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(REQUEST_TIMEOUT_MS)]) : AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await decode(response);
  } catch (cause) {
    throw new Error(`${label}失败：${cause?.message || '上游不可用'}`, { cause });
  }
}

function parseSearch(payload, prefix, exactCode) {
  const table = payload?.QuotationCodeTable;
  if (table?.Status !== 0) throw new Error('东方财富返回异常的搜索响应。');
  if (table.Data == null && table.TotalCount === 0) return [];
  if (!Array.isArray(table.Data)) throw new Error('东方财富返回的搜索结果格式异常。');

  const items = new Map();
  for (const row of table.Data) {
    const market = row?.SecurityTypeName;
    const venue = market === '京A' ? 'bj' : row?.MktNum === '1' ? 'sh' : row?.MktNum === '0' ? 'sz' : '';
    if (!venue || (prefix && venue !== prefix) || (exactCode && row.Code !== exactCode)) continue;
    const item = instrument(`${venue}${row.Code}`);
    if (!item || typeof row.Name !== 'string' || !row.Name.trim()) continue;
    const supported = item.type === 'etf'
      ? row.Classify === 'Fund' && /ETF/i.test(row.Name)
      : ['沪A', '深A', '京A', '科创板', '创业板'].includes(market) || row.Classify === 'AStock';
    if (supported) items.set(item.id, { ...item, name: row.Name.trim() });
  }
  return [...items.values()].slice(0, 20);
}

function number(value) {
  if (typeof value !== 'string' || !/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(value.trim())) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function positive(value) {
  const parsed = number(value);
  return parsed > 0 ? parsed : null;
}

function nonnegative(value) {
  const parsed = number(value);
  return parsed != null && parsed >= 0 ? parsed : null;
}

function isDate(date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const midnight = new Date(`${date}T00:00:00Z`);
  return Number.isFinite(midnight.valueOf()) && midnight.toISOString().startsWith(date);
}

function quoteTime(value) {
  const match = /^(\d{4})(\d{2})(\d{2})([01]\d|2[0-3])([0-5]\d)([0-5]\d)$/.exec(value);
  if (!match) return null;
  const [, year, month, day, hours, minutes, seconds] = match;
  const date = `${year}-${month}-${day}`;
  return isDate(date) ? `${date}T${hours}:${minutes}:${seconds}+08:00` : null;
}

function normalizeQuote(item, fields) {
  const hasRecord = fields?.[2] === item.code && fields?.[1]?.trim();
  const sourceType = fields?.[61]?.trim();
  const matchingType = item.type === 'etf' ? sourceType === 'ETF'
    : sourceType === 'GP-A'
      || (item.exchange === 'SH' && /^68/.test(item.code) && sourceType === 'GP-A-KCB')
      || (item.exchange === 'SZ' && /^30/.test(item.code) && sourceType === 'GP-A-CYB')
      || (item.exchange === 'BJ' && sourceType === 'GP');
  const row = hasRecord && matchingType ? fields : [];
  const price = positive(row[3]);
  const asOf = quoteTime(row[30]);
  const error = hasRecord && matchingType
    ? price !== null && asOf !== null ? null : '腾讯行情报价缺少有效价格或行情时间。'
    : '腾讯行情未返回该标的的 A 股或 ETF 报价。';
  return {
    ...item, name: row[1]?.trim() ?? null, source: QUOTE_SOURCE, asOf, price,
    previousClose: positive(row[4]), open: positive(row[5]), high: positive(row[33]), low: positive(row[34]),
    change: number(row[31]), changePercent: number(row[32]), volume: nonnegative(row[6]),
    volumeUnit: sourceType === 'GP-A-KCB' ? 'share' : 'lot', error,
  };
}

function parseQuotes(body, items) {
  const records = new Map();
  for (const match of body.matchAll(/(?:^|[;\r\n])\s*v_(?:(?:none_)?((?:sh|sz|bj)\d{6}))="([^"\r\n]*)"\s*(?=;|$)/g)) {
    records.set(match[1], match[2].split('~'));
  }
  if (!items.some(({ id }) => records.has(id))) throw new Error('腾讯行情返回异常的批量报价响应。');
  return items.map(item => normalizeQuote(item, records.get(item.id)));
}

function normalizeEastmoneyQuote(payload, item, fallbackReason) {
  const row = payload?.data;
  const venue = item.exchange === 'SH' ? 1 : 0;
  if (payload?.rc !== 0 || row?.f57 !== item.code || row?.f107 !== venue || typeof row?.f58 !== 'string' || !row.f58.trim()) {
    throw new Error('东方财富报价标的或市场不匹配。');
  }
  const finite = value => typeof value === 'number' && Number.isFinite(value) ? value : null;
  const pos = value => finite(value) > 0 ? value : null;
  const timestamp = finite(row.f86);
  const date = timestamp !== null && timestamp >= 946684800 && timestamp < 4102444800 ? new Date(timestamp * 1000) : null;
  const asOf = date ? SHANGHAI_CLOCK.format(date).replace(' ', 'T') + '+08:00' : null;
  const price = pos(row.f43);
  if (price === null || asOf === null) throw new Error('东方财富报价缺少有效价格或源更新时间。');
  return {
    ...item, name: row.f58.trim(), source: '东方财富', asOf, price,
    previousClose: pos(row.f60), open: pos(row.f46), high: pos(row.f44), low: pos(row.f45),
    change: finite(row.f169), changePercent: finite(row.f170),
    volume: finite(row.f47) !== null && row.f47 >= 0 ? row.f47 : null,
    volumeUnit: 'lot', error: null, fallbackReason,
  };
}

function parseHistory(payload, item, now) {
  if (payload?.rc !== 0) throw new Error('东方财富返回异常的日线响应。');
  const data = payload.data;
  if (data == null || (Array.isArray(data.klines) && data.klines.length === 0)) {
    throw new Error(`东方财富暂无 ${item.id} 的日线数据。`);
  }
  if (data.code !== item.code || !Array.isArray(data.klines)) throw new Error(`东方财富日线响应与 ${item.id} 不匹配。`);

  // The source can include the current session before its close. Leave a short publication buffer.
  const [today, time] = SHANGHAI_CLOCK.format(now).split(' ');
  const seen = new Set();
  const bars = [];
  for (const row of data.klines) {
    const [date, open, close, high, low, volume] = typeof row === 'string' ? row.split(',') : [];
    if (!isDate(date) || seen.has(date) || date > today) throw new Error(`东方财富日线日期异常（${item.id}）。`);
    seen.add(date);
    if (date === today && time < '15:05:00') continue;

    const bar = { date, open: positive(open), high: positive(high), low: positive(low), close: positive(close), volume: nonnegative(volume) };
    if (Object.values(bar).includes(null) || bar.high < Math.max(bar.open, bar.close) || bar.low > Math.min(bar.open, bar.close)) {
      throw new Error(`东方财富日线数值异常（${item.id} ${date}）。`);
    }
    bars.push(bar);
  }
  if (bars.length === 0) throw new Error(`东方财富暂无 ${item.id} 的已收盘日线。`);
  bars.sort((a, b) => a.date.localeCompare(b.date));
  return { id: item.id, source: HISTORY_SOURCE, adjustment: 'none', volumeUnit: 'lot', bars };
}

export function createMarket({ fetchMarket = globalThis.fetch, now = () => new Date() } = {}) {
  return {
    async search(query) {
      const text = typeof query === 'string' ? query.trim() : '';
      if (!text) return [];
      if (text.length > 64) throw new Error('搜索内容不能超过 64 个字符。');
      const code = /^(?:(sh|sz|bj)\.?\s*)?(\d{6})(?:\.(sh|sz|bj))?$/i.exec(text);
      const prefix = (code?.[1] || code?.[3])?.toLowerCase();
      const input = code?.[2] ?? text;
      const url = new URL('https://searchapi.eastmoney.com/api/suggest/get');
      url.search = new URLSearchParams({ input, type: '14', count: '30' }).toString();
      const payload = await request(fetchMarket, url, SEARCH_SOURCE, '搜索', response => response.json());
      return parseSearch(payload, prefix, code?.[2]);
    },

    async quotes(ids) {
      if (!Array.isArray(ids) || ids.length > MAX_BATCH) throw new Error(`批量报价每次最多支持 ${MAX_BATCH} 个标的。`);
      const unique = new Map(ids.map(id => {
        const item = requireInstrument(id);
        return [item.id, item];
      }));
      if (unique.size === 0) return [];
      const url = new URL(`https://qt.gtimg.cn/q=${[...unique.keys()].join(',')}`);
      const items = [...unique.values()];
      let primary;
      try {
        const text = await request(fetchMarket, url, QUOTE_SOURCE, '报价', async response => (
          new TextDecoder('gb18030').decode(await response.arrayBuffer())
        ));
        primary = parseQuotes(text, items);
      } catch (error) {
        primary = items.map(item => ({ ...normalizeQuote(item), error: error.message }));
      }
      const result = [...primary];
      const missing = primary.map((quote, index) => quote.error ? index : -1).filter(index => index >= 0);
      const fallbackBudget = AbortSignal.timeout(5_000);
      // Bound concurrency and total fallback time, keeping a 100-item failure
      // inside the page's request timeout rather than waiting on each batch.
      for (let offset = 0; offset < missing.length; offset += 4) {
        await Promise.all(missing.slice(offset, offset + 4).map(async index => {
          const item = items[index], fallbackReason = primary[index].error;
          const secondary = new URL('https://push2.eastmoney.com/api/qt/stock/get');
          secondary.search = new URLSearchParams({
            secid: `${item.exchange === 'SH' ? '1' : '0'}.${item.code}`, fltt: '2',
            fields: 'f43,f44,f45,f46,f47,f57,f58,f60,f86,f107,f169,f170',
          }).toString();
          try {
            fallbackBudget.throwIfAborted();
            const payload = await request(fetchMarket, secondary, '东方财富', '报价', response => response.json(), fallbackBudget);
            result[index] = normalizeEastmoneyQuote(payload, item, fallbackReason);
          } catch (error) {
            result[index] = { ...primary[index], fallbackReason, error: `${fallbackReason}；${error.message}` };
          }
        }));
      }
      return result;
    },

    async history(id) {
      const item = requireInstrument(id);
      const url = new URL('https://push2his.eastmoney.com/api/qt/stock/kline/get');
      url.search = new URLSearchParams({
        secid: `${item.exchange === 'SH' ? '1' : '0'}.${item.code}`,
        fields1: 'f1,f2', fields2: 'f51,f52,f53,f54,f55,f56', klt: '101', fqt: '0',
        end: '20500101', lmt: String(HISTORY_LIMIT + 1),
      }).toString();
      const payload = await request(fetchMarket, url, HISTORY_SOURCE, '日线', response => response.json());
      const result = parseHistory(payload, item, now());
      return { ...result, bars: result.bars.slice(-HISTORY_LIMIT) };
    },
  };
}

export const { search, quotes, history } = createMarket();
