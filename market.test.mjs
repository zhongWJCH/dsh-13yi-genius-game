import assert from 'node:assert/strict';
import test from 'node:test';
import { createMarket, history, instrument, quotes, search } from './market.mjs';

test('instrument normalizes canonical IDs and rejects malformed or off-scope identifiers', () => {
  assert.deepEqual(instrument(' SH520500 '), { id: 'sh520500', code: '520500', exchange: 'SH', type: 'etf' });
  for (const invalid of [600000, null, {}, [], 'sh123456', 'sh000001', 'sz399001', 'hk00700', 'sh60000', 'sh６０００００']) {
    assert.equal(instrument(invalid), null);
  }
});

test('quotes allows 100 requests and rejects 101 before calling the provider', async () => {
  const ids = Array.from({ length: 100 }, (_, index) => `sh${600000 + index}`);
  let requestCount = 0;
  const market = createMarket({ fetchMarket: async url => {
    requestCount += 1;
    assert.equal(url.pathname, `/q=${ids.join(',')}`);
    return new Response(ids.map(id => quoteLine(id, { 1: 'Test stock', 2: id.slice(2), 3: '10', 30: '20261202161500', 61: 'GP-A' })).join('\n'));
  } });
  assert.equal((await market.quotes(ids)).length, 100);
  await assert.rejects(market.quotes([...ids, 'sh600100']), /最多支持 100 个标的/);
  assert.equal(requestCount, 1);
});

function sourceRow(Code, Name, SecurityTypeName, Classify, MktNum) {
  return { Code, Name, SecurityTypeName, Classify, MktNum };
}

function searchFixture(Data) {
  return Response.json({ QuotationCodeTable: { Status: 0, TotalCount: Data?.length ?? 0, Data } });
}

function quoteLine(id, fields) {
  const row = Array(63).fill('');
  for (const [index, value] of Object.entries(fields)) row[index] = value;
  return `v_${id}="${row.join('~')}";`;
}

function historyFixture(klines) {
  return Response.json({ rc: 0, data: { code: '920002', market: 0, klines } });
}

test('search filters non-ETF funds, other markets and indices while preserving canonical ids', async () => {
  const raw = [
    sourceRow('600000', '浦发银行', '沪A', 'AStock', '1'),
    sourceRow('159915', '创业板ETF易方达', '基金', 'Fund', '0'),
    sourceRow('920002', '万达轴承', '京A', 'NEEQ', '0'),
    sourceRow('688234', '天岳先进', '科创板', '23', '1'),
    sourceRow('501018', '南方原油LOF', '基金', 'Fund', '1'),
    sourceRow('510302', '某基金', '基金', 'Fund', '1'),
    sourceRow('399260', '先进制造', '指数', 'Index', '0'),
    sourceRow('02631', '天岳先进', '港股', 'HK', '116'),
  ];
  const market = createMarket({ fetchMarket: async url => {
    assert.equal(url.searchParams.get('input'), '银行');
    return searchFixture(raw);
  } });
  assert.deepEqual((await market.search(' 银行 ')).map(({ id, type }) => [id, type]), [
    ['sh600000', 'stock'], ['sz159915', 'etf'], ['bj920002', 'stock'], ['sh688234', 'stock'],
  ]);
});

test('qualified-code search strips venue for the upstream query and ignores matching codes on other venues', async () => {
  const market = createMarket({ fetchMarket: async url => {
    assert.equal(url.searchParams.get('input'), '000001');
    return searchFixture([
      sourceRow('000002', '万科A', '深A', 'AStock', '0'),
      sourceRow('000001', '上证指数', '指数', 'Index', '1'),
      sourceRow('000001', '平安银行', '深A', 'AStock', '0'),
    ]);
  } });
  assert.deepEqual(await market.search('000001.SZ'), [
    { id: 'sz000001', code: '000001', exchange: 'SZ', type: 'stock', name: '平安银行' },
  ]);
});

test('search matches an upstream success with no results and reports an upstream HTTP error', async () => {
  const empty = createMarket({ fetchMarket: async () => searchFixture(null) });
  assert.deepEqual(await empty.search('未知证券'), []);
  const failed = createMarket({ fetchMarket: async () => new Response('', { status: 503 }) });
  await assert.rejects(failed.search('浦发'), /东方财富搜索失败：HTTP 503/);
});

test('quotes batch preserves source timestamps, source units, zero changes and missing symbols', async () => {
  const data = [
    quoteLine('sh600000', { 1: 'Test bank', 2: '600000', 3: '10.26', 4: '10.26', 5: '10.17', 6: '728977', 30: '20261202161458', 31: '0.00', 32: '0.00', 33: '10.38', 34: '10.10', 61: 'GP-A' }),
    quoteLine('sz159915', { 1: 'Test ETF', 2: '159915', 3: '2.50', 30: '20261202161412', 61: 'ETF' }),
    'v_none_bj920002="";',
  ].join('\n');
  const market = createMarket({ fetchMarket: async url => {
    if (url.hostname === 'push2.eastmoney.com') {
      assert.equal(url.searchParams.get('secid'), '0.920002');
      return Response.json({ rc: 0, data: null });
    }
    assert.equal(url.pathname, '/q=sh600000,sz159915,bj920002');
    return new Response(data);
  } });
  const [stock, etf, missing] = await market.quotes(['SH600000', 'sz159915', 'bj920002', 'sh600000']);
  assert.deepEqual(stock, {
    id: 'sh600000', code: '600000', exchange: 'SH', type: 'stock', name: 'Test bank', source: '腾讯行情',
    asOf: '2026-12-02T16:14:58+08:00', price: 10.26, previousClose: 10.26, open: 10.17, high: 10.38,
    low: 10.1, change: 0, changePercent: 0, volume: 728977, volumeUnit: 'lot', error: null,
  });
  assert.equal(etf.type, 'etf');
  assert.equal(etf.open, null);
  assert.equal(missing.price, null);
  assert.equal(missing.asOf, null);
  assert.match(missing.error, /未返回/);
});

test('quotes decodes Chinese names from GB18030 and rejects invalid source times', async () => {
  const text = quoteLine('sh600000', { 1: '__NAME__', 2: '600000', 3: '10.26', 30: '20260230161458', 61: 'GP-A' });
  const [before, after] = text.split('__NAME__');
  const name = Buffer.from('c6d6b7a2d2f8d0d0', 'hex'); // 浦发银行 in GB18030
  const body = Buffer.concat([Buffer.from(before), name, Buffer.from(after)]);
  const market = createMarket({ fetchMarket: async url => url.hostname === 'qt.gtimg.cn' ? new Response(body) : Response.json({ rc: 0, data: null }) });
  const [quote] = await market.quotes(['sh600000']);
  assert.equal(quote.name, '浦发银行');
  assert.equal(quote.asOf, null);
  assert.match(quote.error, /行情时间/);
});

test('quotes rejects off-scope IDs before networking and reports unexpected provider payloads', async () => {
  const market = createMarket({ fetchMarket: async () => { throw new Error('unexpected network'); } });
  await assert.rejects(market.quotes(['sh000001']), /请输入境内 A 股或 ETF/);
  const malformed = createMarket({ fetchMarket: async () => new Response('<html>error</html>') });
  const [failed] = await malformed.quotes(['sh600000']);
  assert.equal(failed.price, null);
  assert.equal(failed.asOf, null);
  assert.match(failed.error, /异常的批量报价响应/);
});

test('Tencent accepts actual STAR and ChiNext stock types without weakening ETF or venue checks', async () => {
  const data = [
    quoteLine('sh688232', { 1: 'STAR stock', 2: '688232', 3: '18.12', 30: '20261202161449', 61: 'GP-A-KCB' }),
    quoteLine('sz300750', { 1: 'ChiNext stock', 2: '300750', 3: '212.8', 30: '20261202161439', 61: 'GP-A-CYB' }),
    quoteLine('bj920002', { 1: 'Beijing stock', 2: '920002', 3: '47.65', 30: '20261202153331', 61: 'GP' }),
    quoteLine('sz000001', { 1: 'Wrong board', 2: '000001', 3: '12.11', 30: '20261202161500', 61: 'GP-A-KCB' }),
    quoteLine('sh510300', { 1: 'Wrong type', 2: '510300', 3: '4.151', 30: '20261202161455', 61: 'GP-A' }),
  ].join('\n');
  const fallbackIds = [];
  const market = createMarket({ fetchMarket: async url => {
    if (url.hostname === 'qt.gtimg.cn') return new Response(data);
    fallbackIds.push(url.searchParams.get('secid'));
    return Response.json({ rc: 0, data: null });
  } });
  const result = await market.quotes(['sh688232', 'sz300750', 'bj920002', 'sz000001', 'sh510300']);
  for (const quote of result.slice(0, 3)) { assert.equal(quote.error, null); assert.ok(quote.price > 0); }
  assert.equal(result[0].volumeUnit, 'share');
  assert.equal(result[1].volumeUnit, 'lot');
  for (const quote of result.slice(3)) assert.equal(quote.price, null);
  assert.deepEqual(fallbackIds.sort(), ['0.000001', '1.510300']);
});

function eastQuote(overrides = {}) {
  return Response.json({ rc: 0, data: { f57: '688232', f58: 'STAR stock', f107: 1, f43: 18.12, f44: 18.4, f45: 17.72, f46: 17.86, f47: 27135, f60: 17.73, f86: 1796199109, f169: 0.39, f170: 2.2, ...overrides } });
}

test('fallback only fetches missing Tencent items and preserves secondary source time', async () => {
  const calls = [];
  const market = createMarket({ fetchMarket: async url => {
    calls.push(url);
    if (url.hostname === 'qt.gtimg.cn') return new Response(quoteLine('sz000001', { 1: 'Bank', 2: '000001', 3: '12.11', 30: '20261202161500', 61: 'GP-A' }) + 'v_none_sh688232="";');
    assert.equal(url.hostname, 'push2.eastmoney.com');
    assert.equal(url.searchParams.get('secid'), '1.688232');
    assert.equal(url.searchParams.get('fltt'), '2');
    return eastQuote();
  } });
  const [bank, star] = await market.quotes(['sz000001', 'sh688232']);
  assert.equal(calls.length, 2); assert.equal(bank.source, '腾讯行情'); assert.equal(bank.fallbackReason, undefined);
  assert.equal(star.source, '东方财富'); assert.equal(star.error, null); assert.equal(star.price, 18.12);
  assert.equal(star.asOf, '2026-12-02T16:11:49+08:00');
  assert.match(star.fallbackReason, /未返回/);
});

test('Tencent network failure recovers through a valid secondary quote without replacing absent values with zero', async () => {
  const market = createMarket({ fetchMarket: async url => {
    if (url.hostname === 'qt.gtimg.cn') throw new Error('offline');
    return eastQuote({ f46: '-', f47: '-', f169: 0, f170: 0 });
  } });
  const [quote] = await market.quotes(['sh688232']);
  assert.equal(quote.error, null); assert.equal(quote.open, null); assert.equal(quote.volume, null);
  assert.equal(quote.change, 0); assert.equal(quote.changePercent, 0); assert.match(quote.fallbackReason, /offline/);
});

test('both sources failing or secondary identity/time being invalid leaves an explicit missing quote', async () => {
  for (const invalid of [{ f57: '00700' }, { f107: 116 }, { f86: '-' }, { f43: '-' }, { f86: null }]) {
    const market = createMarket({ fetchMarket: async url => {
      if (url.hostname === 'qt.gtimg.cn') return new Response('v_none_sh688232="";');
      return eastQuote(invalid);
    } });
    const [quote] = await market.quotes(['sh688232']);
    assert.equal(quote.price, null); assert.equal(quote.asOf, null); assert.match(quote.error, /东方财富/);
  }
  const offline = createMarket({ fetchMarket: async () => { throw new Error('offline'); } });
  const [quote] = await offline.quotes(['sz000001']);
  assert.equal(quote.price, null); assert.equal(quote.asOf, null); assert.match(quote.error, /腾讯行情报价失败/); assert.match(quote.error, /东方财富报价失败/);
});

test('history maps Beijing market daily bars in date order and skips the open Shanghai session', async () => {
  const market = createMarket({ now: () => new Date('2026-12-02T06:50:00Z'), fetchMarket: async url => {
    assert.equal(url.searchParams.get('secid'), '0.920002');
    assert.equal(url.searchParams.get('fqt'), '0');
    return historyFixture(['2026-12-02,47.58,47.65,47.97,46.60,12048', '2026-12-01,46.80,46.87,47.12,46.75,11000', '2026-11-30,46.50,46.80,47.00,46.45,10110']);
  } });
  assert.deepEqual(await market.history('bj920002'), {
    id: 'bj920002', source: '东方财富', adjustment: 'none', volumeUnit: 'lot', bars: [
      { date: '2026-11-30', open: 46.5, high: 47, low: 46.45, close: 46.8, volume: 10110 },
      { date: '2026-12-01', open: 46.8, high: 47.12, low: 46.75, close: 46.87, volume: 11000 },
    ],
  });
});

test('history reports empty and inconsistent daily data', async () => {
  const now = () => new Date('2026-12-02T08:00:00Z');
  const empty = createMarket({ now, fetchMarket: async () => historyFixture([]) });
  await assert.rejects(empty.history('bj920002'), /暂无 bj920002 的日线数据/);
  const invalid = createMarket({ now, fetchMarket: async () => historyFixture(['2026-12-02,47.58,47.65,46.97,46.60,12048']) });
  await assert.rejects(invalid.history('bj920002'), /日线数值异常/);
});

test('live provider smoke test across Shanghai, Shenzhen and Beijing', { skip: process.env.DSH_CN_MARKET_LIVE !== '1' }, async () => {
  const symbols = ['sh600000', 'sz159915', 'bj920002'];
  const result = await Promise.all([
    search('浦发'), search('159915'), search('万达轴承'), quotes(symbols), ...symbols.map(id => history(id)),
  ]);
  for (const [index, id] of symbols.entries()) {
    assert.ok(result[index].some(row => row.id === id), `search did not return ${id}`);
    const quote = result[3].find(row => row.id === id);
    assert.equal(quote?.error, null, JSON.stringify(quote));
    assert.ok(quote.price > 0 && Date.parse(quote.asOf) > 0);
    assert.equal(result[4 + index].id, id);
    assert.ok(result[4 + index].bars.length >= 21);
    console.log(`${id} ${quote.source} ${quote.asOf} ${quote.price} | ${result[4 + index].source} ${result[4 + index].bars.length} bars through ${result[4 + index].bars.at(-1).date}`);
  }
});
