window.__ModuleLoader__.load({
  id: 'dsh-13yi-genius-game',
  factory(require) {
    const React = require('react');
    const { createElement: h, useEffect, useRef, useState, useSyncExternalStore } = React;
    const PANEL = 'cn-market';
    const BUILTIN = 'ma5-20';
    const FILE_BYTES = 128 * 1024;
    const zh = {
      title: '13亿天才游戏', scope: 'A 股 · ETF', watchlist: '自选', search: '搜索名称或代码', searching: '正在搜索…',
      noMatches: '没有匹配标的', alreadyAdded: '已自选', add: '添加', remove: '移除', emptyWatch: '搜索证券名称或代码，添加第一只自选。',
      code: '标的', price: '现价', change: '涨跌幅', refresh: '刷新报价', refreshing: '刷新报价中…', online: '估算交易时段 · 15秒尝试刷新',
      closed: '非连续交易时段', offline: '离线', quotesFailed: '报价更新失败', partial: '部分报价不可用', stale: '报价时间较早',
      noQuote: '暂无报价', sourceTime: '源时间', source: '来源', retry: '重试', loading: '正在加载…', failed: '请求失败',
      float: '浮窗', compact: '收起', expand: '展开浮窗', openPanel: '打开全页', close: '关闭', back: '返回聊天',
      move: '拖拽浮窗。也可用方向键移动', positions: '持仓备注', cost: '每股成本（元）', quantity: '数量（股，可选）',
      save: '保存', saving: '保存中…', badCost: '请输入有效的非负数成本及非负整数数量，留空可清除。',
      marketValue: '估算市值', profit: '估算盈亏', history: '日线收盘走势', historyEmpty: '暂无有效日线', unadjusted: '不复权',
      strategy: '策略', builtin: '内置', import: '导入策略', chooseFile: '选择文本文件', importHelp: 'UTF-8 .md / .txt · 最大 128 KiB',
      badFile: '请选择有效的 UTF-8 .md 或 .txt 文本，大小不得超过 128 KiB。', importPreview: '导入预览', cancel: '取消',
      preview: '查看策略内容', delete: '删除策略', model: '分析模型', noModel: '不使用模型', loadModels: '刷新模型列表',
      modelMode: '本次会将所选标的的成本、策略内容和行情发送给所选 DSH 模型。',
      deterministicMode: '使用行情数据确定性计算 MA5/20。', needsModel: '已选自定义文档策略。请先选择 DSH 模型，再运行分析。',
      run: '运行分析', runWithModel: '发送所列数据并分析', running: '正在分析…', report: '研究报告', copy: '复制 Markdown',
      download: '下载 Markdown', copied: '已复制', copyFailed: '复制失败，请下载 Markdown。', noReport: '选择标的和策略后，手动运行分析。',
      oldReport: '旧报告 · 标的、成本、数量、策略或模型已变更', modelReport: 'DSH 模型报告', localReport: '确定性分析',
      ma5: 'MA5', ma20: 'MA20', signal: '信号', maDate: '信号日期', golden_cross: '金叉', death_cross: '死叉', above: 'MA5 在上', below: 'MA5 在下', equal: '均线相等',
      buy: '金叉', sell: '死叉', hold: '维持', wait: '观望', insufficient: '数据不足', undefinedSignal: '未知',
      disclaimer: '仅供研究 · 行情可能延迟', currency: '人民币', strategyContent: '策略内容', asOfNote: '北京时间',
      snapshotUpdated: '报价快照已更新，报告保留原源时间。', priorResult: '最近分析失败，以下为上次结果。', maReference: 'MA5/20 参考',
      appearance: '外观', followTheme: '跟随 DSH', lightTheme: '浅色', darkTheme: '深色', researchDesk: '你的市场研究工作台', analysisWorkspace: '策略分析', startHere: '从一只自选开始', startHelp: '搜索名称或代码，关注价格，再选择策略开始研究。', gettingReady: '正在载入你的工作台', loadHelp: '自选和策略正在从 DSH 读取，你可以先搜索证券。', modelLoading: '正在读取 DSH 模型…', priceChange: '较前收盘', savedNote: '成本仅为手工备注，分析使用已保存的数值。', reportHelp: '行情、策略与成本，汇成一份可追溯的研究。',
      noModels: '没有可用的文本模型，请在 DSH 模型设置中添加。', savedCost: '已保存每股成本', savedQuantity: '已保存数量', notSet: '未填写',
    };
    const en = {
      title: '13亿天才游戏', scope: 'A-shares · ETFs', watchlist: 'Watchlist', search: 'Search name or symbol', searching: 'Searching…',
      noMatches: 'No matching securities', alreadyAdded: 'Watching', add: 'Add', remove: 'Remove', emptyWatch: 'Search for a security to start your watchlist.',
      code: 'Security', price: 'Price', change: 'Change', refresh: 'Refresh quotes', refreshing: 'Refreshing quotes…', online: 'Estimated trading hours · refresh attempted every 15s',
      closed: 'Outside continuous trading', offline: 'Offline', quotesFailed: 'Quote refresh failed', partial: 'Some quotes unavailable', stale: 'Quote may be delayed',
      noQuote: 'No quote', sourceTime: 'Quote time', source: 'Source', retry: 'Retry', loading: 'Loading…', failed: 'Request failed',
      float: 'Float', compact: 'Collapse', expand: 'Expand window', openPanel: 'Open full page', close: 'Close', back: 'Back to chat',
      move: 'Drag the window or use arrow keys to move it', positions: 'Position notes', cost: 'Cost per share (CNY)', quantity: 'Shares (optional)',
      save: 'Save', saving: 'Saving…', badCost: 'Enter a non-negative cost and a non-negative whole share count, or leave them blank to clear.',
      marketValue: 'Estimated value', profit: 'Estimated P&L', history: 'Daily close history', historyEmpty: 'No valid daily history', unadjusted: 'Unadjusted',
      strategy: 'Strategy', builtin: 'Built-in', import: 'Import strategy', chooseFile: 'Choose text file', importHelp: 'UTF-8 .md / .txt · up to 128 KiB',
      badFile: 'Choose a valid UTF-8 .md or .txt text file up to 128 KiB.', importPreview: 'Import preview', cancel: 'Cancel',
      preview: 'View strategy content', delete: 'Delete strategy', model: 'Analysis model', noModel: 'No model', loadModels: 'Refresh models',
      modelMode: 'The selected security’s cost, strategy content and quote data will be sent to the selected DSH model.',
      deterministicMode: 'Compute MA5/20 deterministically from market data.', needsModel: 'Select a DSH model to analyze this custom strategy document.',
      run: 'Run analysis', runWithModel: 'Send listed data and analyze', running: 'Analyzing…', report: 'Research report', copy: 'Copy Markdown',
      download: 'Download Markdown', copied: 'Copied', copyFailed: 'Could not copy. Download the Markdown instead.', noReport: 'Select a security and strategy to run an analysis.',
      oldReport: 'Older report · security, saved cost, quantity, strategy or model changed', modelReport: 'DSH model report', localReport: 'Deterministic analysis',
      ma5: 'MA5', ma20: 'MA20', signal: 'Signal', maDate: 'Signal date', golden_cross: 'Golden cross', death_cross: 'Death cross', above: 'MA5 above', below: 'MA5 below', equal: 'MAs equal',
      buy: 'Golden cross', sell: 'Death cross', hold: 'Hold', wait: 'Wait', insufficient: 'Insufficient data', undefinedSignal: 'Unknown',
      disclaimer: 'Research only · Quotes may be delayed', currency: 'CNY', strategyContent: 'Strategy content', asOfNote: 'China Standard Time',
      snapshotUpdated: 'The quote snapshot has changed. The report retains its original quote time.', priorResult: 'Latest analysis failed. Showing the previous result.', maReference: 'MA5/20 reference',
      appearance: 'Appearance', followTheme: 'Follow DSH', lightTheme: 'Light', darkTheme: 'Dark', researchDesk: 'Your market research workspace', analysisWorkspace: 'Strategy analysis', startHere: 'Start with your first security', startHelp: 'Search a name or symbol, follow its price, then choose a strategy to begin.', gettingReady: 'Preparing your workspace', loadHelp: 'Loading your watchlist and strategies from DSH. You can already search.', modelLoading: 'Reading DSH models…', priceChange: 'vs. previous close', savedNote: 'Costs are manual notes. Analysis uses the saved values.', reportHelp: 'Market data, strategy and costs in one traceable research report.',
      noModels: 'No text models available. Add one in DSH model settings.', savedCost: 'Saved cost per share', savedQuantity: 'Saved quantity', notSet: 'Not set',
    };

    const css = `
      .cnm{--bg:var(--dsw-alias-bg-base);--surface:var(--dsw-alias-bg-layer-1);--sunken:var(--dsw-alias-bg-layer-2);--ink:var(--dsw-alias-label-primary);--muted:var(--dsw-alias-label-secondary);--rule:var(--dsw-alias-border-l1);--rule-strong:var(--dsw-alias-border-l2);--accent:var(--dsw-alias-brand-primary);--up:var(--dsw-alias-state-error-primary);--down:var(--dsw-alias-state-success-primary);--warn:var(--dsw-alias-state-warn-primary);color:var(--ink);font:14px/1.55 -apple-system,BlinkMacSystemFont,'SF Pro Text','PingFang SC','Microsoft YaHei UI',sans-serif;box-sizing:border-box;-webkit-font-smoothing:antialiased}
      .cnm *,.cnm *::after,.cnm *::before{box-sizing:border-box}.cnm h1,.cnm h2,.cnm h3,.cnm p,.cnm dl{margin:0}.cnm h1{font-size:clamp(26px,2.7vw,34px);line-height:1.2;letter-spacing:-.045em;font-weight:720}.cnm h2{font-size:18px;letter-spacing:-.025em;font-weight:650}.cnm h3{font-size:14px;font-weight:600}.cnm button,.cnm input,.cnm select{font:inherit;color:inherit}.cnm button,.cnm input,.cnm select{min-height:36px;border:1px solid var(--rule);border-radius:9px;background:var(--surface);padding:7px 11px;transition:background .15s,border-color .15s,box-shadow .15s}.cnm button:not(:disabled),.cnm summary{cursor:pointer}.cnm button:hover:not(:disabled){background:var(--sunken);border-color:var(--rule-strong)}.cnm button:active:not(:disabled){transform:translateY(1px)}.cnm button:disabled{opacity:.43;cursor:default}.cnm :focus-visible{outline:3px solid color-mix(in srgb,var(--accent) 55%,transparent);outline-offset:2px}.cnm input:focus,.cnm select:focus{border-color:var(--accent)}.cnm button.cnm-primary{background:color-mix(in srgb,var(--accent) 9%,var(--surface));border-color:color-mix(in srgb,var(--accent) 60%,var(--rule));color:var(--accent);font-weight:600;padding-inline:17px}.cnm button.cnm-primary:hover:not(:disabled){background:color-mix(in srgb,var(--accent) 15%,var(--surface));border-color:var(--accent)}.cnm button.cnm-quiet{border-color:transparent;background:transparent;box-shadow:none}.cnm .cnm-accent{color:var(--accent)}
      .cnm-page{height:100%;min-height:0;overflow:auto;background:var(--bg);container-type:inline-size}.cnm-wrap{max-width:1540px;margin:0 auto;padding:30px clamp(18px,3.3%,48px) 22px}.cnm-top,.cnm-row,.cnm-head,.cnm-actions{display:flex;align-items:center;gap:10px}.cnm-top,.cnm-head{justify-content:space-between;flex-wrap:wrap}.cnm-actions{flex-wrap:wrap}.cnm-top{padding:0 0 26px;gap:20px}.cnm-brand{display:grid;gap:5px}.cnm-eyebrow{font-size:12px;font-weight:600;color:var(--muted);letter-spacing:.04em}.cnm-meta{color:var(--muted);font-size:12px;overflow-wrap:anywhere}.cnm-num{font-variant-numeric:tabular-nums;letter-spacing:-.025em}.cnm-badge{display:inline-flex;align-items:center;color:var(--muted);font-size:11px;line-height:1.4;border:0;border-radius:6px;padding:4px 7px;background:var(--sunken);white-space:normal;max-width:100%}.cnm-up{color:var(--up)}.cnm-down{color:var(--down)}.cnm-warn{color:var(--warn)}.cnm-error{color:var(--up);overflow-wrap:anywhere}.cnm-status{font-size:11px}.cnm-status .cnm-badge{background:transparent;padding:0}.cnm-status .cnm-badge::before{content:'';width:5px;height:5px;border-radius:50%;background:currentColor;margin-inline-end:6px;flex-shrink:0}.cnm-appearance{display:flex;align-items:center;gap:7px}.cnm-appearance select{min-height:32px;padding-block:4px;font-size:12px;max-width:116px;background:transparent}.cnm-toolbar{gap:8px}
      .cnm-grid{display:grid;grid-template-columns:minmax(280px,.78fr) minmax(0,1.9fr);gap:24px;align-items:start}.cnm-stack{display:grid;gap:22px;min-width:0}.cnm-card{min-width:0;padding:22px;background:var(--surface);border:1px solid color-mix(in srgb,var(--rule) 65%,transparent);border-radius:16px;box-shadow:0 2px 7px color-mix(in srgb,var(--ink) 3%,transparent)}.cnm-card .cnm-head{margin-bottom:17px}.cnm-watch-card{padding:20px 12px 12px;position:sticky;top:16px}.cnm-watch-card>.cnm-head{padding-inline:8px}.cnm-watch-card>.cnm-head button{font-size:11px;padding:4px 6px;min-height:28px}.cnm-search{margin:0 5px 15px}.cnm-search-field{position:relative}.cnm-search-field svg{position:absolute;left:11px;top:12px;width:15px;height:15px;color:var(--muted);pointer-events:none}.cnm-search input{width:100%;margin:0;border:0;background:var(--sunken);padding-inline-start:34px;min-height:39px}.cnm-search ol,.cnm-watch{list-style:none;margin:0;padding:0}.cnm-search li{padding:9px 1px;border-bottom:1px solid var(--rule);justify-content:space-between}.cnm-search li>span{min-width:0}.cnm-search li strong{font-size:12px}.cnm-search li small{display:block}.cnm-search li button{font-size:11px;min-height:29px;padding:4px 8px}.cnm-search ol{max-height:240px;overflow:auto;padding:0 5px}.cnm-watch{max-height:600px;overflow:auto}.cnm-watch-head,.cnm-watch li{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(54px,.72fr) minmax(60px,.75fr);gap:8px;align-items:center;text-align:right}.cnm-watch-head{padding:0 9px 8px;font-size:10px}.cnm-watch li{position:relative;padding:8px 9px;min-height:66px;border-radius:10px;margin:2px 0}.cnm-watch li+li::before{content:'';height:1px;background:var(--rule);position:absolute;top:-1px;left:9px;right:9px;opacity:.55}.cnm-watch li:has([aria-pressed=true]){background:color-mix(in srgb,var(--accent) 10%,var(--surface));box-shadow:none}.cnm-watch li:has([aria-pressed=true])::before,.cnm-watch li:has([aria-pressed=true])+li::before{opacity:0}.cnm-watch button,.cnm-watch-head span:first-child{text-align:start}.cnm-watch button{padding:0;min-width:0;min-height:42px;border-radius:5px}.cnm-watch button:hover:not(:disabled){background:transparent}.cnm-watch strong,.cnm-watch small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cnm-watch strong{font-size:13px;font-weight:600}.cnm-watch small{color:var(--muted);font-size:10px;margin-top:3px;letter-spacing:.02em}.cnm-watch li>span{white-space:nowrap;font-size:13px;font-weight:550}.cnm-watch li>span:last-child{font-size:11px;background:var(--sunken);border-radius:6px;padding:4px 5px}.cnm-empty{display:grid;justify-items:center;text-align:center;gap:10px;padding:38px 16px;color:var(--muted)}.cnm-empty-icon{width:45px;height:45px;display:grid;place-items:center;color:var(--accent);background:color-mix(in srgb,var(--accent) 9%,var(--surface));border-radius:14px;margin-bottom:3px}.cnm-empty h3{font-size:15px;color:var(--ink)}.cnm-empty p{max-width:300px;font-size:12px}.cnm-state-note{padding:14px 18px;margin-bottom:20px;border-radius:12px;background:var(--surface);border:1px solid var(--rule)}
      .cnm-detail>.cnm-head{margin-bottom:24px}.cnm-security-heading{display:grid;gap:5px}.cnm-security-heading h2{font-size:25px;line-height:1.25;letter-spacing:-.04em}.cnm-security-heading .cnm-badge{background:transparent;padding:0;letter-spacing:.03em}.cnm-quote{display:flex;gap:12px;align-items:baseline;flex-wrap:wrap}.cnm-price{font-size:clamp(36px,4.5vw,54px);font-weight:600;letter-spacing:-.055em;line-height:1.12;color:var(--ink)}.cnm-quote-change{font-size:14px;font-weight:550}.cnm-section{border-top:1px solid var(--rule);padding-top:19px;margin-top:21px}.cnm-form{display:flex;flex-wrap:wrap;gap:12px;align-items:end}.cnm-form label{display:grid;gap:7px;min-width:130px;flex:1;color:var(--muted);font-size:12px;font-weight:500}.cnm-form input,.cnm-form select{width:100%;min-width:0;color:var(--ink);font-size:13px;background:var(--bg)}.cnm-form select{padding-inline-end:28px}.cnm-form input{font-variant-numeric:tabular-nums}.cnm-note{margin-top:12px!important}.cnm-chart{width:100%;height:190px;display:block;margin-top:10px}.cnm-chart-key{justify-content:space-between;gap:8px;font-size:10px}.cnm-pre{white-space:pre-wrap;overflow-wrap:anywhere;font:12px/1.8 -apple-system,BlinkMacSystemFont,'SF Pro Text','PingFang SC','Microsoft YaHei UI',sans-serif;background:var(--bg);border:1px solid var(--rule);border-radius:10px;padding:15px;margin:12px 0 0;max-height:320px;overflow:auto}.cnm-import{margin-top:14px}.cnm-import input{max-width:100%;font-size:12px}.cnm input::file-selector-button{font:inherit;color:var(--ink);background:var(--sunken);border:0;border-radius:6px;padding:5px 9px;margin-right:8px}.cnm details summary{font-size:12px;color:var(--muted);padding-block:4px}.cnm details[open] summary{color:var(--ink)}.cnm-metrics{display:flex;flex-wrap:wrap;gap:16px 24px;margin-top:15px}.cnm-metrics>div{min-width:85px}.cnm-metrics dd{font-size:20px;letter-spacing:-.04em;font-weight:600;line-height:1.5}.cnm-model-note{padding:12px 14px;border:0;border-radius:10px;color:var(--muted);font-size:12px;background:var(--bg);margin:0 0 15px!important}.cnm-cost-form .cnm-form{margin-top:13px}.cnm-cost-form .cnm-form button{margin-bottom:0}.cnm-cost-form .cnm-metrics{padding-top:3px}.cnm-cost-form .cnm-metrics strong{font-size:15px;font-weight:550}.cnm-strategy>.cnm-form{padding:15px;background:var(--bg);border-radius:12px}.cnm-strategy>.cnm-form input,.cnm-strategy>.cnm-form select{background:var(--surface)}.cnm-strategy>.cnm-form button{min-height:34px;font-size:11px}.cnm-report-head{margin-bottom:18px}.cnm-report-body{margin-top:24px;border-top:1px solid var(--rule);padding-top:10px;max-height:660px;overflow:auto;overflow-wrap:anywhere;font-size:13px;line-height:1.85}.cnm-report-body p{margin:13px 0;white-space:pre-wrap}.cnm-report-body h3{font-size:19px;line-height:1.4;letter-spacing:-.025em;margin:20px 0 12px}.cnm-report-body h4{font-size:15px;margin:20px 0 8px}.cnm-report-body ul{padding-inline-start:22px;margin:12px 0}.cnm-report-body li{margin:7px 0;white-space:pre-wrap}.cnm-report-body pre{white-space:pre-wrap;font:11px/1.8 ui-monospace,SFMono-Regular,Consolas,monospace;background:var(--bg);border-radius:10px;padding:12px;overflow:auto}.cnm-report-body hr{border:0;border-top:1px solid var(--rule);margin:23px 0}.cnm-footer{display:flex;justify-content:space-between;gap:12px;margin-top:22px;font-size:11px}.cnm-step{font-size:10px;font-weight:600;letter-spacing:.08em;color:var(--muted);text-transform:uppercase;margin-bottom:5px!important}
      .cnm-overlay{pointer-events:auto;position:fixed;z-index:1;width:min(370px,calc(100vw - 16px));max-height:calc(100dvh - 16px);overflow:auto;background:var(--dsw-alias-bg-overlay,var(--surface));border:1px solid var(--rule);border-radius:16px;box-shadow:0 12px 36px color-mix(in srgb,var(--ink) 15%,transparent),0 2px 6px color-mix(in srgb,var(--ink) 5%,transparent)}.cnm-dock{padding:10px 11px;border-bottom:1px solid var(--rule);flex-wrap:nowrap}.cnm-dock .cnm-grip{cursor:move;touch-action:none;user-select:none;flex:1;text-align:start;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;font-size:12px;font-weight:600}.cnm-dock .cnm-actions{flex-wrap:nowrap;gap:2px}.cnm-dock button{min-height:27px;padding:2px 7px;border-radius:7px}.cnm-overlay-body{padding:15px}.cnm-overlay .cnm-watch{max-height:205px;margin-top:13px}.cnm-overlay .cnm-watch li{min-height:53px;padding:5px 7px}.cnm-overlay .cnm-price{font-size:34px}.cnm-overlay .cnm-meta{font-size:10px;line-height:1.5}.cnm-overlay .cnm-quote{gap:8px;margin-top:12px}.cnm-overlay .cnm-quote-change{font-size:12px}.cnm-overlay .cnm-watch strong{font-size:12px}.cnm-overlay .cnm-head{gap:7px}.cnm-overlay .cnm-status{max-width:150px;text-align:end}
      @container (max-width:850px){.cnm-grid{grid-template-columns:minmax(240px,.85fr) minmax(0,1.5fr);gap:16px}.cnm-card{padding:17px}.cnm-watch-card{padding:17px 9px 9px}.cnm-wrap{padding:24px 19px}.cnm-top{align-items:flex-start}.cnm-toolbar{justify-content:flex-end;max-width:240px}.cnm-chart{height:160px}}
      @container (max-width:640px){.cnm-grid{grid-template-columns:minmax(0,1fr)}.cnm-watch-card{position:static}.cnm-watch{max-height:270px}.cnm-top{display:block}.cnm-toolbar{justify-content:flex-start;max-width:none;margin-top:18px}.cnm-form{gap:10px}.cnm-card{border-radius:14px}.cnm-top h1{font-size:28px}.cnm-report-body{max-height:none}.cnm-footer{flex-wrap:wrap}}
      @media(prefers-reduced-motion:reduce){.cnm *{transition:none!important;scroll-behavior:auto!important}}
    `;

    const digits = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 3 });
    const money = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const cst = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai', dateStyle: 'short', timeStyle: 'medium', hourCycle: 'h23' });
    const shanghaiSession = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Shanghai', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    const fmt = (value, format = digits) => Number.isFinite(value) ? format.format(value) : '—';
    const signed = (value, suffix = '') => Number.isFinite(value) ? `${value > 0 ? '+' : ''}${fmt(value)}${suffix}` : '—';
    const tone = value => value > 0 ? 'cnm-up' : value < 0 ? 'cnm-down' : '';
    const modelKey = model => model ? JSON.stringify([model.provider, model.model]) : '';
    const signalLabel = (signal, t) => t(String(signal || 'undefinedSignal').replaceAll('-', '_'));
    const adjustmentLabel = (value, t) => value === 'none' ? t('unadjusted') : value;
    const reportHistory = (report, t) => report.historySource ? `${report.historySource} · ${adjustmentLabel(report.adjustment, t) || '—'}` : '';
    const timeLabel = value => value && Number.isFinite(Date.parse(value)) ? cst.format(new Date(value)) : '—';
    const errorText = error => error instanceof Error ? error.message : String(error);

    function duringSession(now) {
      const parts = Object.fromEntries(shanghaiSession.formatToParts(now).map(({ type, value }) => [type, value]));
      const minute = Number(parts.hour) * 60 + Number(parts.minute);
      return !['Sat', 'Sun'].includes(parts.weekday) && ((minute >= 570 && minute < 690) || (minute >= 780 && minute < 900));
    }

    function initialAppearance() {
      try { const value = localStorage.getItem('cn-market-appearance'); return ['light', 'dark'].includes(value) ? value : 'follow'; } catch { return 'follow'; }
    }
    // Fixed appearances are local semantic palettes. Built-in DSH themes can
    // advertise empty token maps because their colors live in the host CSS.
    // Follow mode deliberately inherits that CSS instead of copying a palette.
    const fixedPalettes = {
      light: {
        '--dsw-alias-bg-base': '#f5f5f7', '--dsw-alias-bg-layer-1': '#ffffff',
        '--dsw-alias-bg-layer-2': '#ededf0', '--dsw-alias-bg-overlay': '#ffffff',
        '--dsw-alias-border-l1': '#ddddE3', '--dsw-alias-border-l2': '#b9bac3',
        '--dsw-alias-brand-primary': '#0066cc', '--dsw-alias-label-primary': '#1d1d1f',
        '--dsw-alias-label-secondary': '#64646d', '--dsw-alias-state-error-primary': '#b32630',
        '--dsw-alias-state-idle-primary': '#64646d', '--dsw-alias-state-success-primary': '#187140',
        '--dsw-alias-state-warn-primary': '#946000', '--dsw-specific-sidebar-fill': '#ededf0',
      },
      dark: {
        '--dsw-alias-bg-base': '#161618', '--dsw-alias-bg-layer-1': '#222225',
        '--dsw-alias-bg-layer-2': '#2e2e33', '--dsw-alias-bg-overlay': '#29292e',
        '--dsw-alias-border-l1': '#3b3b42', '--dsw-alias-border-l2': '#60606b',
        '--dsw-alias-brand-primary': '#70b7ff', '--dsw-alias-label-primary': '#f5f5f7',
        '--dsw-alias-label-secondary': '#b2b2bd', '--dsw-alias-state-error-primary': '#ff858b',
        '--dsw-alias-state-idle-primary': '#b2b2bd', '--dsw-alias-state-success-primary': '#6bd59b',
        '--dsw-alias-state-warn-primary': '#ecc16d', '--dsw-specific-sidebar-fill': '#1c1c1f',
      },
    };
    function appearanceStyle(state) {
      const snapshot = state.themeSnapshot;
      if (state.appearance === 'follow') return { colorScheme: snapshot?.active?.colorScheme || 'light dark' };
      const scheme = state.appearance === 'dark' ? 'dark' : 'light';
      const choice = snapshot?.themes?.find(theme => theme.id === scheme)
        || snapshot?.themes?.find(theme => theme.colorScheme === scheme);
      const tokens = Object.fromEntries(Object.entries(choice?.tokens || {}).filter(([key, value]) => key.startsWith('--dsw-alias-') && typeof value === 'string'));
      return { ...fixedPalettes[scheme], ...tokens, colorScheme: scheme };
    }
    function Appearance({ state, store, t }) {
      return h('label', { className: 'cnm-appearance' }, h('span', { className: 'cnm-meta' }, t('appearance')),
        h('select', { value: state.appearance, onChange: event => {
          const value = event.target.value;
          try { localStorage.setItem('cn-market-appearance', value); } catch { /* Optional appearance persistence. */ }
          store.publish({ appearance: value });
        } }, ['follow', 'light', 'dark'].map(value => h('option', { key: value, value }, t({ follow: 'followTheme', light: 'lightTheme', dark: 'darkTheme' }[value])))));
    }
    function Glyph({ kind = 'chart', size = 22 }) {
      return h('svg', { viewBox: '0 0 24 24', width: size, height: size, fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true },
        kind === 'search' ? h(React.Fragment, null, h('circle', { cx: 10.5, cy: 10.5, r: 6.5 }), h('path', { d: 'm16 16 5 5' })) : h(React.Fragment, null, h('path', { d: 'M4 4v16h16' }), h('path', { d: 'm7 15 4-5 4 2 5-7' })));
    }
    function Empty({ title, description, icon = 'chart' }) {
      return h('div', { className: 'cnm-empty' }, h('span', { className: 'cnm-empty-icon' }, h(Glyph, { kind: icon })), h('h3', null, title), h('p', null, description));
    }

    function emptyState() {
      return { watchlist: [], strategies: [], selectedStrategy: BUILTIN, model: null, reports: [] };
    }

    function createMarketStore(t) {
      const listeners = new Set();
      const pending = new Set();
      let state = {
        appearance: initialAppearance(), themeSnapshot: null,
        data: emptyState(), loaded: false, loadError: '', writing: false, writeError: '', selected: '',
        quotes: {}, quoteError: '', refreshing: false, offline: navigator.onLine === false, now: Date.now(),
        float: false, collapsed: false, position: null, report: null, analyzing: false, analyzeError: '',
      };
      let clientCount = 0;
      let clock = null;
      let disposed = false;
      let quotesRequest = null;
      let stateRequest = null;
      let queuedRefresh = false;
      const publish = patch => {
        if (disposed) return;
        state = { ...state, ...patch };
        listeners.forEach(listener => listener());
      };

      async function api(op, { payload, params, signal } = {}) {
        if (disposed) throw new DOMException('Disposed', 'AbortError');
        const controller = new AbortController();
        const abort = () => controller.abort();
        pending.add(controller);
        if (signal?.aborted) abort();
        signal?.addEventListener('abort', abort, { once: true });
        const timeout = window.setTimeout(abort, op === 'analyze' ? 200_000 : 18_000);
        try {
          const path = `/api/cn-market/${op}${params ? `?${new URLSearchParams(params)}` : ''}`;
          const response = await fetch(path, {
            signal: controller.signal, credentials: 'same-origin', cache: 'no-store',
            ...(payload === undefined ? {} : {
              method: 'POST', headers: { 'Content-Type': 'application/json', 'X-CN-Market': '1' }, body: JSON.stringify(payload),
            }),
          });
          const result = await response.json().catch(() => null);
          if (!response.ok || result?.ok !== true) throw new Error(result?.error || `${t('failed')} (${response.status})`);
          return result.value;
        } finally {
          window.clearTimeout(timeout);
          pending.delete(controller);
          signal?.removeEventListener('abort', abort);
        }
      }

      function acceptData(data) {
        const selected = data.watchlist.some(item => item.id === state.selected) ? state.selected : data.watchlist[0]?.id || '';
        const ids = new Set(data.watchlist.map(item => item.id));
        const quotes = Object.fromEntries(Object.entries(state.quotes).filter(([id]) => ids.has(id)));
        const reports = data.reports || [];
        const currentReport = state.report && reports.find(report => report.id === state.report.id);
        publish({ data, selected, quotes, loaded: true, loadError: '', report: currentReport || reports[0] || null });
      }

      async function refresh() {
        if (quotesRequest) {
          queuedRefresh = true;
          return;
        }
        const ids = state.data.watchlist.map(item => item.id);
        publish({ now: Date.now() });
        if (!clientCount || !ids.length || navigator.onLine === false) return;
        const controller = new AbortController();
        quotesRequest = controller;
        publish({ refreshing: true });
        try {
          const quotes = await api('quotes', { params: { ids: ids.join(',') }, signal: controller.signal });
          if (controller.signal.aborted) return;
          const active = new Set(state.data.watchlist.map(item => item.id));
          const next = { ...state.quotes };
          for (const quote of quotes) {
            if (!active.has(quote.id)) continue;
            next[quote.id] = quote.error && Number.isFinite(next[quote.id]?.price)
              ? { ...next[quote.id], error: quote.error } : quote;
          }
          publish({ quotes: next, quoteError: '' });
        } catch (error) {
          if (!controller.signal.aborted) publish({ quoteError: errorText(error) });
        } finally {
          quotesRequest = null;
          publish({ refreshing: false, now: Date.now() });
          if (queuedRefresh) {
            queuedRefresh = false;
            void refresh();
          }
        }
      }

      async function load() {
        if (stateRequest || disposed) return;
        const controller = new AbortController();
        stateRequest = controller;
        publish({ loadError: '' });
        try {
          const data = await api('state', { signal: controller.signal });
          if (controller.signal.aborted) return;
          acceptData(data);
          void refresh();
        } catch (error) {
          if (!controller.signal.aborted) publish({ loadError: errorText(error) });
        } finally {
          stateRequest = null;
          if (controller.signal.aborted && clientCount && !state.loaded && !disposed) void load();
        }
      }

      function updateConnectivity() {
        const offline = navigator.onLine === false;
        publish({ offline, now: Date.now() });
        if (offline) quotesRequest?.abort();
        else if (!state.loaded) void load();
        else void refresh();
      }

      function start() {
        clientCount += 1;
        if (clientCount === 1) {
          window.addEventListener('online', updateConnectivity);
          window.addEventListener('offline', updateConnectivity);
          clock = window.setInterval(refresh, 15_000);
          updateConnectivity();
          if (state.offline && !state.loaded) void load();
        }
        return () => {
          clientCount -= 1;
          if (clientCount === 0) stop();
        };
      }

      function stop() {
        window.clearInterval(clock);
        clock = null;
        window.removeEventListener('online', updateConnectivity);
        window.removeEventListener('offline', updateConnectivity);
        queuedRefresh = false;
        quotesRequest?.abort();
        stateRequest?.abort();
      }

      async function mutate(op, payload) {
        if (state.writing || !state.loaded) return false;
        publish({ writing: true, writeError: '' });
        try {
          acceptData(await api(op, { payload }));
          if (op === 'watch' && payload.action === 'add') publish({ selected: payload.item.id });
          if (op === 'watch' && payload.action !== 'cost') void refresh();
          return true;
        } catch (error) {
          publish({ writeError: errorText(error) });
          return false;
        } finally {
          publish({ writing: false });
        }
      }

      async function analyze() {
        const { selected, data } = state;
        if (!selected || state.analyzing || state.writing || state.offline || (!data.model && data.selectedStrategy !== BUILTIN)) return;
        publish({ analyzing: true, analyzeError: '' });
        try {
          const payload = { id: selected, strategyId: data.selectedStrategy, model: data.model };
          publish({ report: await api('analyze', { payload }) });
        } catch (error) {
          publish({ analyzeError: errorText(error) });
        } finally {
          publish({ analyzing: false });
        }
      }

      return {
        read: () => state,
        subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
        start, refresh, load, api, analyze, mutate, publish,
        dispose() {
          disposed = true;
          stop();
          pending.forEach(controller => controller.abort());
          listeners.clear();
        },
      };
    }

    function useRequest(api, op, value, parameter, delay = 0) {
      const [result, setResult] = useState({ value: null, data: null, error: '', loading: false });
      useEffect(() => {
        if (!value) return;
        const controller = new AbortController();
        const timer = window.setTimeout(async () => {
          setResult({ value, data: null, error: '', loading: true });
          try {
            const data = await api(op, { params: parameter ? { [parameter]: value } : undefined, signal: controller.signal });
            if (!controller.signal.aborted) setResult({ value, data, error: '', loading: false });
          } catch (error) {
            if (!controller.signal.aborted) setResult({ value, data: null, error: errorText(error), loading: false });
          }
        }, delay);
        return () => { window.clearTimeout(timer); controller.abort(); };
      }, [api, op, value, parameter, delay]);
      return result.value === value ? result : { data: null, error: '', loading: Boolean(value) };
    }

    function button(text, onClick, props = {}) {
      return h('button', { type: 'button', onClick, ...props }, text);
    }

    function Status({ state, t }) {
      const inSession = duringSession(state.now);
      const quoteValues = Object.values(state.quotes);
      const partial = quoteValues.some(quote => quote.error);
      const stale = inSession && quoteValues.some(q => Number.isFinite(Date.parse(q.asOf)) && state.now - Date.parse(q.asOf) > 120_000);
      const text = state.offline ? 'offline' : state.quoteError ? 'quotesFailed' : partial ? 'partial' : stale ? 'stale' : inSession ? 'online' : 'closed';
      const warning = ['offline', 'quotesFailed', 'partial', 'stale'].includes(text);
      const reason = state.quoteError || (!state.offline && partial ? quoteValues.find(quote => quote.error)?.error : '');
      return h('div', { role: 'status', className: 'cnm-status' },
        h('span', { className: `cnm-badge ${warning ? 'cnm-warn' : ''}` }, t(text)),
        reason ? h('p', { className: 'cnm-meta cnm-warn' }, reason) : null);
    }

    function Search({ store, state, t }) {
      const [query, setQuery] = useState('');
      const result = useRequest(store.api, 'search', query.trim(), 'q', 240);
      return h('div', { className: 'cnm-search' },
        h('div', { className: 'cnm-search-field' }, h(Glyph, { kind: 'search', size: 15 }), h('input', { type: 'search', value: query, maxLength: 64, disabled: state.offline, 'aria-label': t('search'), placeholder: t('search'), onChange: e => setQuery(e.target.value), onKeyDown: e => { if (e.key === 'Escape') setQuery(''); } })),
        result.loading ? h('p', { role: 'status', className: 'cnm-meta' }, t('searching')) : null,
        result.error ? h('p', { role: 'alert', className: 'cnm-error' }, result.error) : null,
        result.data?.length === 0 ? h('p', { role: 'status', className: 'cnm-meta' }, t('noMatches')) : null,
        result.data?.length ? h('ol', null, result.data.map(item => {
          const added = state.data.watchlist.some(watched => watched.id === item.id);
          return h('li', { key: item.id, className: 'cnm-row' },
            h('span', null, h('strong', null, item.name), ' ', h('small', { className: 'cnm-meta cnm-num' }, `${item.code} · ${item.exchange} · ${item.type.toUpperCase()}`)),
            button(t(added ? 'alreadyAdded' : 'add'), async () => {
              if (await store.mutate('watch', { action: 'add', item })) setQuery('');
            }, { disabled: added || state.writing || !state.loaded, 'aria-label': `${t(added ? 'alreadyAdded' : 'add')} ${item.name}` }));
        })) : null);
    }

    function Watchlist({ state, store, t }) {
      return h(React.Fragment, null,
        h('div', { className: 'cnm-watch-head cnm-meta', 'aria-hidden': true }, h('span', null, t('code')), h('span', null, t('price')), h('span', null, t('change'))),
        state.data.watchlist.length ? h('ul', { className: 'cnm-watch', 'aria-label': t('watchlist') }, state.data.watchlist.map(item => {
          const quote = state.quotes[item.id];
          return h('li', { key: item.id },
            button(h(React.Fragment, null, h('strong', null, item.name), h('small', { className: 'cnm-num' }, `${item.code} · ${item.exchange}`)),
              () => store.publish({ selected: item.id }), { className: 'cnm-quiet', 'aria-pressed': state.selected === item.id, title: item.name }),
            h('span', { className: `cnm-num ${tone(quote?.change)}`, title: quote?.error || undefined }, fmt(quote?.price)),
            h('span', { className: `cnm-num ${tone(quote?.changePercent)}` }, signed(quote?.changePercent, '%')));
        })) : h(Empty, { title: t(state.loaded ? 'startHere' : 'gettingReady'), description: state.loadError || t(state.loaded ? 'startHelp' : 'loadHelp'), icon: 'search' }));
    }

    function Quote({ item, quote, t }) {
      return h(React.Fragment, null,
        h('div', { className: 'cnm-quote' },
          h('strong', { className: 'cnm-price cnm-num' }, fmt(quote?.price)),
          h('span', { className: `cnm-num cnm-quote-change ${tone(quote?.change)}` }, `${signed(quote?.change)} (${signed(quote?.changePercent, '%')})`),
          h('span', { className: 'cnm-meta' }, t('currency'))),
        h('p', { className: 'cnm-meta cnm-num' }, quote?.source || t('noQuote'), ' · ', t('sourceTime'), ' ', timeLabel(quote?.asOf), quote?.asOf ? ` (${t('asOfNote')})` : ''),
        quote?.error ? h('p', { className: 'cnm-warn' }, quote.error) : null);
    }

    function CostForm({ item, quote, state, store, t }) {
      const [cost, setCost] = useState(item.cost ?? '');
      const [quantity, setQuantity] = useState(item.quantity ?? '');
      const [validation, setValidation] = useState(false);
      const notional = Number.isFinite(item.quantity) && Number.isFinite(quote?.price) ? item.quantity * quote.price : null;
      const profit = notional !== null && Number.isFinite(item.cost) ? (quote.price - item.cost) * item.quantity : null;
      return h('form', { className: 'cnm-section cnm-cost-form', noValidate: true, onSubmit: event => {
        event.preventDefault();
        const parsedCost = String(cost).trim() === '' ? null : Number(cost);
        const parsedQty = String(quantity).trim() === '' ? null : Number(quantity);
        const invalid = (parsedCost !== null && (!Number.isFinite(parsedCost) || parsedCost < 0)) ||
          (parsedQty !== null && (!Number.isSafeInteger(parsedQty) || parsedQty < 0)) ||
          Array.from(event.currentTarget.querySelectorAll('input')).some(input => input.validity.badInput);
        setValidation(invalid);
        if (!invalid) void store.mutate('watch', { action: 'cost', id: item.id, cost: parsedCost, quantity: parsedQty });
      } }, h('h3', null, t('positions')),
      h('div', { className: 'cnm-form' },
        h('label', null, t('cost'), h('input', { type: 'number', min: 0, step: 'any', value: cost, onChange: e => setCost(e.target.value) })),
        h('label', null, t('quantity'), h('input', { type: 'number', min: 0, step: 1, value: quantity, onChange: e => setQuantity(e.target.value) })),
        h('button', { type: 'submit', disabled: state.writing }, t(state.writing ? 'saving' : 'save'))),
      h('p', { className: 'cnm-meta cnm-note' }, t('savedNote')),
      validation ? h('p', { role: 'alert', className: 'cnm-error' }, t('badCost')) : null,
      h('div', { className: 'cnm-metrics cnm-meta' },
        h('span', null, `${t('marketValue')} `, h('strong', { className: 'cnm-num' }, fmt(notional, money))),
        h('span', null, `${t('profit')} `, h('strong', { className: `cnm-num ${tone(profit)}` }, fmt(profit, money)))));
    }

    function History({ item, store, t }) {
      const canvas = useRef(null);
      const { data, error, loading } = useRequest(store.api, 'history', item.id, 'id');
      const bars = React.useMemo(() => data?.bars?.filter(bar => Number.isFinite(bar.close)).slice(-48) || [], [data]);
      useEffect(() => {
        const element = canvas.current;
        if (!element || !bars.length) return;
        const paint = () => {
          const { width, height } = element.getBoundingClientRect();
          if (width < 2 || height < 2) return;
          const ratio = Math.min(window.devicePixelRatio || 1, 3);
          element.width = Math.round(width * ratio);
          element.height = Math.round(height * ratio);
          const pen = element.getContext('2d');
          if (!pen) return;
          const style = getComputedStyle(element);
          const low = Math.min(...bars.map(b => b.close));
          const high = Math.max(...bars.map(b => b.close));
          const pad = 7;
          pen.scale(ratio, ratio);
          pen.strokeStyle = style.borderTopColor;
          pen.setLineDash([3, 3]);
          for (let i = 0; i < 4; i++) {
            const y = pad + (height - pad * 2) * i / 3;
            pen.beginPath(); pen.moveTo(pad, y); pen.lineTo(width - pad, y); pen.stroke();
          }
          pen.setLineDash([]);
          pen.strokeStyle = style.color;
          pen.lineWidth = 1.6;
          pen.beginPath();
          bars.forEach((bar, index) => {
            const x = pad + (width - pad * 2) * index / Math.max(1, bars.length - 1);
            const y = high === low ? height / 2 : height - pad - (height - pad * 2) * (bar.close - low) / (high - low);
            if (index === 0) pen.moveTo(x, y); else pen.lineTo(x, y);
          });
          if (bars.length === 1) pen.lineTo(width - pad, height / 2);
          pen.stroke();
        };
        paint();
        const observer = new ResizeObserver(paint);
        observer.observe(element);
        const themeChanges = new MutationObserver(paint);
        for (let parent = element.parentElement; parent; parent = parent.parentElement) {
          themeChanges.observe(parent, { attributes: true, attributeFilter: ['class', 'style', 'data-theme', 'data-color-scheme'] });
        }
        const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
        systemTheme.addEventListener('change', paint);
        return () => { observer.disconnect(); themeChanges.disconnect(); systemTheme.removeEventListener('change', paint); };
      }, [bars]);
      return h('div', { className: 'cnm-section' },
        h('div', { className: 'cnm-head' }, h('h3', null, t('history')), data ? h('span', { className: 'cnm-meta' }, `${data.source} · ${adjustmentLabel(data.adjustment, t)}`) : null),
        error ? h('p', { className: 'cnm-error', role: 'alert' }, error) : loading ? h('p', { className: 'cnm-meta' }, t('loading')) : !bars.length ? h('p', { className: 'cnm-meta' }, t('historyEmpty')) :
          h(React.Fragment, null,
            h('canvas', { ref: canvas, className: 'cnm-chart', role: 'img', 'aria-label': `${t('history')} ${bars[0].date} ${fmt(bars[0].close)} → ${bars.at(-1).date} ${fmt(bars.at(-1).close)}`, style: { color: 'var(--accent)', borderTopColor: 'var(--rule)' } }),
            h('div', { className: 'cnm-row cnm-chart-key cnm-num cnm-meta' }, h('time', { dateTime: bars[0].date }, bars[0].date), h('span', null, fmt(bars.at(-1).close)), h('time', { dateTime: bars.at(-1).date }, bars.at(-1).date))));
    }

    async function readStrategyFile(file) {
      if (!/\.(?:md|txt)$/i.test(file.name) || !file.size || file.size > FILE_BYTES) throw new Error('file');
      const bytes = await file.arrayBuffer();
      const content = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
      if (!content.trim() || content.length > 65_536 || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/u.test(content)) throw new Error('text');
      const title = file.name.replace(/\.(?:md|txt)$/i, '').trim().slice(0, 100);
      return { title: title || file.name, content };
    }

    function StrategyControls({ state, store, item, t }) {
      const [draft, setDraft] = useState(null);
      const [fileError, setFileError] = useState(false);
      const [modelReload, setModelReload] = useState(1);
      const fileReadVersion = useRef(0);
      useEffect(() => () => { fileReadVersion.current += 1; }, []);
      const models = useRequest(store.api, 'models', String(modelReload));
      const active = state.data.strategies.find(strategy => strategy.id === state.data.selectedStrategy);
      const noCustomModel = !state.data.model && state.data.selectedStrategy !== BUILTIN;
      const availableModels = models.data || [];
      const selectedModel = modelKey(state.data.model);
      return h('section', { className: 'cnm-card cnm-strategy' },
        h('div', { className: 'cnm-head' }, h('div', null, h('p', { className: 'cnm-step' }, '02 · ', t('analysisWorkspace')), h('h2', null, t('strategy'))), active?.id === BUILTIN ? h('span', { className: 'cnm-badge' }, t('builtin')) : null),
        h('div', { className: 'cnm-form' },
          h('label', null, t('strategy'), h('select', { value: state.data.selectedStrategy, disabled: !state.loaded || state.writing, onChange: e => void store.mutate('strategy', { action: 'select', id: e.target.value }) },
            state.data.strategies.map(strategy => h('option', { key: strategy.id, value: strategy.id }, strategy.title)))),
          h('label', null, t('model'), h('select', { value: selectedModel, disabled: !state.loaded || state.writing, onChange: e => {
            const choice = availableModels.find(model => modelKey(model) === e.target.value);
            if (!e.target.value || choice) void store.mutate('settings', { model: choice ? { provider: choice.provider, model: choice.model } : null });
          } }, h('option', { value: '' }, t('noModel')),
          state.data.model && !availableModels.some(model => modelKey(model) === selectedModel) ? h('option', { value: selectedModel }, `${state.data.model.provider} / ${state.data.model.model}`) : null,
          availableModels.map(model => h('option', { key: modelKey(model), value: modelKey(model) }, `${model.name || model.model} · ${model.provider}`)))),
          button(t('loadModels'), () => setModelReload(n => n + 1), { disabled: models.loading })),
        models.loading ? h('p', { className: 'cnm-meta cnm-note', role: 'status' }, t('modelLoading')) : null,
        models.error ? h('div', { className: 'cnm-actions cnm-note' }, h('p', { className: 'cnm-error', role: 'alert' }, models.error), button(t('retry'), () => setModelReload(n => n + 1))) : models.data?.length === 0 ? h('p', { className: 'cnm-meta cnm-note', role: 'status' }, t('noModels')) : null,
        active ? h('details', { key: active.id, className: 'cnm-section' }, h('summary', null, t('preview')),
          h('pre', { className: 'cnm-pre', tabIndex: 0, 'aria-label': t('strategyContent') }, active.content),
          active.id !== BUILTIN ? button(t('delete'), () => void store.mutate('strategy', { action: 'remove', id: active.id }), { className: 'cnm-quiet', disabled: state.writing }) : null) : null,
        h('details', { className: 'cnm-import' }, h('summary', null, t('import')),
          h('label', { className: 'cnm-row cnm-note' }, t('chooseFile'), h('input', { type: 'file', accept: '.md,.txt', disabled: state.writing || !state.loaded, onChange: async event => {
            const file = event.target.files?.[0];
            event.target.value = '';
            if (!file) return;
            const version = ++fileReadVersion.current;
            setDraft(null);
            setFileError(false);
            try {
              const imported = await readStrategyFile(file);
              if (fileReadVersion.current === version) setDraft(imported);
            } catch {
              if (fileReadVersion.current === version) setFileError(true);
            }
          } })), h('p', { className: 'cnm-meta' }, t('importHelp')),
          fileError ? h('p', { className: 'cnm-error', role: 'alert' }, t('badFile')) : null,
          draft ? h('div', { className: 'cnm-section' }, h('h3', null, `${t('importPreview')} · ${draft.title}`), h('pre', { className: 'cnm-pre', tabIndex: 0 }, draft.content),
            h('div', { className: 'cnm-actions cnm-note' }, button(t('import'), async () => {
              const version = fileReadVersion.current;
              if (await store.mutate('strategy', { action: 'add', ...draft }) && fileReadVersion.current === version) setDraft(null);
            }, { disabled: state.writing, className: 'cnm-primary' }), button(t('cancel'), () => setDraft(null)))) : null),
        h('div', { className: 'cnm-section' },
          h('p', { id: 'cnm-analysis-consent', className: 'cnm-model-note' }, state.data.model
            ? `${t('modelMode')} ${state.data.model.provider} / ${state.data.model.model}. ${t('savedCost')} ${item?.cost == null ? t('notSet') : fmt(item.cost)} · ${t('savedQuantity')} ${item?.quantity ?? t('notSet')}` : t(noCustomModel ? 'needsModel' : 'deterministicMode')),
          button(t(state.analyzing ? 'running' : state.data.model ? 'runWithModel' : 'run'), store.analyze, { className: 'cnm-primary', disabled: !item || state.analyzing || state.writing || state.offline || noCustomModel, 'aria-describedby': 'cnm-analysis-consent' }),
          state.analyzeError ? h('p', { className: 'cnm-error cnm-note', role: 'alert' }, state.analyzeError) : null));
    }

    const mdInline = value => String(value ?? '').replace(/[\r\n]+/g, ' ').replace(/[\\`*_\[\]<>]/g, '\\$&');
    function reportMarkdown(report, t) {
      const tech = report.technical;
      const mode = report.model ? `${t('modelReport')} · ${mdInline(report.model.provider)} / ${mdInline(report.model.model)}` : t(report.strategy?.id === BUILTIN ? 'localReport' : 'needsModel');
      return [
        `# ${mdInline(report.security?.name || report.id)} (${mdInline(report.security?.code)})`,
        '', `${mdInline(report.strategy?.title)} · ${mode}`, '', `${timeLabel(report.generatedAt)} (${t('asOfNote')})`, '',
        tech ? `${report.strategy?.id !== BUILTIN ? t('maReference') + '\n' : ''}${t('signal')}: ${signalLabel(tech.signal, t)}  \n${t('ma5')}: ${fmt(tech.ma5)}  \n${t('ma20')}: ${fmt(tech.ma20)}  \n${t('maDate')}: ${mdInline(tech.asOf)}` : '',
        '', `${t('source')}: ${mdInline(report.quote?.source || '—')} · ${t('sourceTime')}: ${timeLabel(report.quote?.asOf)}`,
        ...(reportHistory(report, t) ? [`${t('history')}: ${mdInline(reportHistory(report, t))} · ${report.bars?.length ?? '—'}`] : []),
        ...(report.strategy?.sha256 ? [`SHA-256: ${mdInline(report.strategy.sha256)}`] : []),
        '', tech?.reason || '', ...(tech?.warnings || []).map(warning => `- ${warning}`), '', report.text || '', '', t('disclaimer'), '',
      ].join('\n');
    }

    function ResearchText({ text }) {
      const blocks = String(text || '').split(/\n\s*\n/);
      function inline(value) {
        return value.split(/(\*\*[^*]+\*\*)/g).map((part, index) => part.startsWith('**') && part.endsWith('**') ? h('strong', { key: index }, part.slice(2, -2)) : part);
      }
      return h('div', { className: 'cnm-report-body', tabIndex: 0 }, blocks.map((block, index) => {
        const value = block.trim();
        if (!value) return null;
        if (/^---+$/.test(value)) return h('hr', { key: index });
        const heading = /^(#{1,4})\s+([^\n]+)$/.exec(value);
        if (heading) return h(heading[1].length <= 2 ? 'h3' : 'h4', { key: index }, inline(heading[2]));
        if (value.split('\n').every(line => /^\s*[-*]\s+/.test(line))) return h('ul', { key: index }, value.split('\n').map((line, i) => h('li', { key: i }, inline(line.replace(/^\s*[-*]\s+/, '')))));
        if (value.includes('|') && /\|\s*:?-{3}/.test(value)) return h('pre', { key: index }, value);
        return h('p', { key: index }, inline(value));
      }));
    }

    function Report({ state, t }) {
      const [feedback, setFeedback] = useState('');
      const urlRef = useRef(null);
      const lifetime = useRef(0);
      useEffect(() => () => {
        lifetime.current += 1;
        if (urlRef.current) {
          URL.revokeObjectURL(urlRef.current);
          urlRef.current = null;
        }
      }, []);
      const report = state.report;
      if (!report) return h('section', { className: 'cnm-card' }, h('p', { className: 'cnm-step' }, '03 · ', t('report')), h('h2', null, t('report')), h(Empty, { title: t('reportHelp'), description: t('noReport') }));
      const item = state.data.watchlist.find(watched => watched.id === state.selected);
      const sameSecurity = (report.security?.id || report.id) === state.selected;
      const old = !sameSecurity || report.strategy?.id !== state.data.selectedStrategy || modelKey(report.model) !== modelKey(state.data.model)
        || (report.security?.cost ?? null) !== (item?.cost ?? null) || (report.security?.quantity ?? null) !== (item?.quantity ?? null);
      const currentQuoteTime = state.quotes[state.selected]?.asOf;
      const reportQuoteTime = report.quote?.asOf;
      const snapshotUpdated = sameSecurity && currentQuoteTime && reportQuoteTime && Date.parse(currentQuoteTime) !== Date.parse(reportQuoteTime);
      const tech = report.technical;
      const content = reportMarkdown(report, t);
      const mode = report.model ? `${t('modelReport')} · ${report.model.provider} / ${report.model.model}` : t(report.strategy?.id === BUILTIN ? 'localReport' : 'needsModel');
      return h('section', { className: 'cnm-card' },
        h('div', { className: 'cnm-head' }, h('h2', null, t('report')), old ? h('span', { role: 'status', className: 'cnm-badge cnm-warn' }, t('oldReport')) : null),
        state.analyzeError ? h('p', { role: 'status', className: 'cnm-warn' }, t('priorResult')) : null,
        snapshotUpdated ? h('p', { className: 'cnm-meta' }, t('snapshotUpdated')) : null,
        h('div', { className: 'cnm-row' }, h('strong', null, report.security?.name || report.id), h('span', { className: 'cnm-meta cnm-num' }, report.security?.code), ' · ', report.strategy?.title),
        h('p', { className: 'cnm-meta' }, mode, ' · ', timeLabel(report.generatedAt)),
        h('p', { className: 'cnm-meta cnm-num' }, report.quote?.source || t('noQuote'), ' · ', t('sourceTime'), ' ', timeLabel(report.quote?.asOf), reportHistory(report, t) ? ` · ${reportHistory(report, t)}` : ''),
        tech ? h(React.Fragment, null,
          report.strategy?.id !== BUILTIN ? h('h3', { className: 'cnm-note' }, t('maReference')) : null,
          h('dl', { className: 'cnm-metrics cnm-num' },
            h('div', null, h('dt', { className: 'cnm-meta' }, t('signal')), h('dd', { style: { margin: 0 } }, signalLabel(tech.signal, t))),
            h('div', null, h('dt', { className: 'cnm-meta' }, t('ma5')), h('dd', { style: { margin: 0 } }, fmt(tech.ma5))),
            h('div', null, h('dt', { className: 'cnm-meta' }, t('ma20')), h('dd', { style: { margin: 0 } }, fmt(tech.ma20))),
            h('div', null, h('dt', { className: 'cnm-meta' }, t('maDate')), h('dd', { style: { margin: 0 } }, tech.asOf || '—'))),
          tech.reason ? h('p', { className: 'cnm-meta' }, tech.reason) : null,
          ...(tech.warnings || []).map((warning, i) => h('p', { key: i, className: 'cnm-warn' }, warning))) : null,
        h(ResearchText, { text: report.text }),
        h('div', { className: 'cnm-actions cnm-note' }, button(t('copy'), async () => {
          const version = lifetime.current;
          let message = t('copied');
          try { await navigator.clipboard.writeText(content); } catch { message = t('copyFailed'); }
          if (lifetime.current === version) setFeedback(message);
        }), button(t('download'), () => {
          if (urlRef.current) URL.revokeObjectURL(urlRef.current);
          const url = URL.createObjectURL(new Blob([content], { type: 'text/markdown;charset=utf-8' }));
          urlRef.current = url;
          const anchor = document.createElement('a');
          anchor.href = url;
          anchor.download = `${String(report.security?.code || 'cn-market').replace(/[^\w-]/g, '')}-research.md`;
          anchor.click();
        }), h('span', { role: 'status', className: 'cnm-meta' }, feedback)));
    }

    function Detail({ item, quote, state, store, t }) {
      if (!item) return null;
      return h('section', { className: 'cnm-card cnm-detail' },
        h('div', { className: 'cnm-head' }, h('div', { className: 'cnm-security-heading' },
          h('h2', null, item.name), h('span', { className: 'cnm-badge cnm-num' }, `${item.exchange} ${item.code} · ${item.type.toUpperCase()}`)),
        button(t('remove'), () => void store.mutate('watch', { action: 'remove', id: item.id }), { className: 'cnm-quiet', disabled: state.writing, 'aria-label': `${t('remove')} ${item.name}` })),
        h(Quote, { item, quote, t }),
        h(History, { item, store, t }),
        h(CostForm, { key: `${item.id}/${item.cost}/${item.quantity}`, item, quote, state, store, t }));
    }

    function Page({ state, store, t, layout }) {
      const item = state.data.watchlist.find(watched => watched.id === state.selected);
      return h('main', { className: 'cnm cnm-page', style: appearanceStyle(state), 'aria-label': t('title') }, h('div', { className: 'cnm-wrap' },
        h('header', { className: 'cnm-top' }, h('div', { className: 'cnm-brand' }, h('p', { className: 'cnm-eyebrow' }, t('scope')), h('h1', null, t('title')), h('p', { className: 'cnm-meta' }, t('researchDesk'))),
          h('div', { className: 'cnm-actions cnm-toolbar' }, h(Appearance, { state, store, t }), button(t('float'), () => store.publish({ float: true, collapsed: false }), { 'aria-pressed': state.float }), button(t('back'), () => layout.selectPanel(null), { className: 'cnm-quiet' }))),
        state.loadError ? h('div', { className: 'cnm-state-note cnm-actions' }, h('p', { className: 'cnm-error', role: 'alert' }, state.loadError), button(t('retry'), store.load)) : !state.loaded ? h('div', { className: 'cnm-state-note', role: 'status' }, h('strong', null, t('gettingReady')), h('p', { className: 'cnm-meta' }, t('loadHelp'))) : null,
        state.writeError ? h('p', { className: 'cnm-error cnm-state-note', role: 'alert' }, state.writeError) : null,
        h('div', { className: 'cnm-grid' },
          h('section', { className: 'cnm-card cnm-watch-card' }, h('div', { className: 'cnm-head' }, h('div', null, h('p', { className: 'cnm-step' }, '01 · ', t('scope')), h('h2', null, t('watchlist'), ' ', h('span', { className: 'cnm-meta cnm-num' }, state.data.watchlist.length))),
            button(t(state.refreshing ? 'refreshing' : 'refresh'), store.refresh, { className: 'cnm-quiet', disabled: state.refreshing || state.offline || !state.loaded })),
          h(Search, { store, state, t }), h(Watchlist, { store, state, t })),
          h('div', { className: 'cnm-stack' }, h(Detail, { item, quote: state.quotes[item?.id], state, store, t }),
            h(StrategyControls, { item, state, store, t }), h(Report, { key: state.report?.generatedAt || '', state, t }))),
        h('footer', { className: 'cnm-meta cnm-footer' }, h(Status, { state, t }), h('span', null, t('disclaimer')))));
    }

    function Floating({ state, store, t, layout }) {
      const element = useRef(null);
      const drag = useRef(null);
      const item = state.data.watchlist.find(watched => watched.id === state.selected);
      function clamp(left, top) {
        const { width, height } = element.current.getBoundingClientRect();
        return {
          left: Math.max(8, Math.min(left, window.innerWidth - width - 8)),
          top: Math.max(8, Math.min(top, window.innerHeight - height - 8)),
        };
      }
      useEffect(() => {
        function fit() {
          if (!element.current || !store.read().position) return;
          const rect = element.current.getBoundingClientRect();
          const next = clamp(rect.left, rect.top);
          if (Math.abs(next.left - rect.left) > 1 || Math.abs(next.top - rect.top) > 1) store.publish({ position: next });
        }
        const observer = new ResizeObserver(fit);
        observer.observe(element.current);
        window.addEventListener('resize', fit);
        return () => { observer.disconnect(); window.removeEventListener('resize', fit); };
      }, [store]);
      function endDrag(event) {
        if (drag.current?.pointer !== event.pointerId) return;
        drag.current = null;
        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
      }
      return h('aside', {
        ref: element, className: 'cnm cnm-overlay', style: { ...appearanceStyle(state), ...(state.position || { right: 14, bottom: 14 }) }, 'aria-label': t('title'),
      }, h('div', { className: 'cnm-head cnm-dock' },
      button(`⠿ ${t('title')}`, undefined, {
        className: 'cnm-grip cnm-quiet', title: t('move'), 'aria-label': t('move'),
        onPointerDown(event) {
          if (!event.isPrimary || event.button !== 0) return;
          const rect = element.current.getBoundingClientRect();
          drag.current = { pointer: event.pointerId, x: event.clientX - rect.left, y: event.clientY - rect.top };
          event.currentTarget.setPointerCapture(event.pointerId);
        },
        onPointerMove(event) {
          if (drag.current?.pointer === event.pointerId) store.publish({ position: clamp(event.clientX - drag.current.x, event.clientY - drag.current.y) });
        },
        onPointerUp: endDrag, onPointerCancel: endDrag, onLostPointerCapture: endDrag,
        onKeyDown(event) {
          const step = event.shiftKey ? 30 : 10;
          const delta = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[event.key];
          if (!delta) return;
          event.preventDefault();
          const rect = element.current.getBoundingClientRect();
          store.publish({ position: clamp(rect.left + delta[0], rect.top + delta[1]) });
        },
      }), h('div', { className: 'cnm-actions' },
        button(state.collapsed ? '+' : '−', () => store.publish({ collapsed: !state.collapsed }), { title: t(state.collapsed ? 'expand' : 'compact'), 'aria-label': t(state.collapsed ? 'expand' : 'compact'), 'aria-expanded': !state.collapsed }),
        button('↗', () => { layout.selectPanel(PANEL); store.publish({ float: false }); }, { title: t('openPanel'), 'aria-label': t('openPanel') }),
        button('×', () => store.publish({ float: false }), { title: t('close'), 'aria-label': t('close') }))),
      h('div', { className: 'cnm-overlay-body' },
        h('div', { className: 'cnm-head' }, h('strong', null, item?.name || t('watchlist')), h(Status, { state, t })),
        state.collapsed ? null : h(React.Fragment, null,
          item ? h(Quote, { item, quote: state.quotes[item.id], t }) : null,
          h(Watchlist, { state, store, t }))));
    }

    return {
      inject: ['slots', 'layout', 'locale', 'theme'],
      apply(ctx) {
        const ns = 'cn-market';
        ctx.effect(() => {
          const dispose = [['zh-CN', zh], ['en-US', en]].map(([language, dictionary]) => ctx.locale.register(ns, language, dictionary));
          return () => dispose.forEach(fn => fn());
        });
        const translate = ctx.locale.bind(ns);
        function t(key) {
          const translated = translate(key);
          if (translated && translated !== key && translated !== `${ns}.${key}` && translated !== `${ns}:${key}`) return translated;
          const locale = ctx.locale.getLocale();
          const dictionary = /^en(?:-|$)/i.test(locale?.id || locale?.locale || '') ? en : zh;
          return dictionary[key] ?? key;
        }
        const store = createMarketStore(t);
        store.publish({ themeSnapshot: ctx.theme.getTheme() });
        ctx.on('theme/change', snapshot => store.publish({ themeSnapshot: snapshot }));
        ctx.effect(() => store.dispose);
        const useMarket = () => useSyncExternalStore(store.subscribe, store.read);
        const useLocale = () => useSyncExternalStore(ctx.locale.subscribe.bind(ctx.locale), ctx.locale.getSnapshot.bind(ctx.locale));
        function Icon({ size = 20 }) {
          return h('span', { 'aria-hidden': true, style: { display: 'inline-grid', placeItems: 'center', width: size, height: size, color: 'var(--dsw-alias-label-secondary)' } }, h(Glyph, { size: size * .9 }));
        }
        function MainSlot() {
          const state = useMarket();
          useLocale();
          useEffect(store.start, []);
          return h(React.Fragment, null, h('style', null, css), h(Page, { state, store, t, layout: ctx.layout }));
        }
        function FloatingSlot() {
          const state = useMarket();
          useLocale();
          useEffect(() => state.float ? store.start() : undefined, [state.float]);
          return state.float ? h(React.Fragment, null, h('style', null, css), h(Floating, { state, store, t, layout: ctx.layout })) : null;
        }
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({ name: 'sidebar.panellist', id: PANEL, order: 14, label: () => t('title') }, Icon));
        ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: PANEL }, MainSlot));
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({ name: 'shell.overlay', id: 'cn-market-floating', order: 14 }, FloatingSlot));
      },
    };
  },
});
