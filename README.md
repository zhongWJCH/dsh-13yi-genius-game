# 13亿天才游戏

在 DeepSeek Harness 中研究国内 A 股与 ETF：搜索、保存自选、跟踪报价、记录成本，选择文档策略和 DSH 模型生成研究报告。

界面按 Apple 的层级、留白和反馈原则设计，提供 **跟随 DSH、浅色、深色** 三种局部外观。不会修改整个 DSH 的主题。配套全页工作台和可拖动浮窗。

## 安装

已验证宿主：**DSH 0.2.2-rc.5**，Windows。当前兼容范围限定在0.2.2版本线；其他系统的实际浏览器体验尚未验证。

在DSH「插件 → 添加插件」粘贴以下预构建包链接：

```
https://github.com/zhongWJCH/dsh-13yi-genius-game/releases/download/v1.1.0/dsh-13yi-genius-game-1.1.0.tgz
```

或从源码安装：

```
github:zhongWJCH/dsh-13yi-genius-game#v1.1.0
```

无安装构建脚本。Host运行时依赖zod，客户端使用DSH自带React。启用后刷新页面，在左栏选择「13亿天才游戏」。插件市场收录状态以目录PR和市场搜索结果为准，公开仓库与Release不等于已经收录。

开发目录本地安装仍可选择本目录。早期安装名为`dsh-13yi-genius-game`的用户，先停用或移除该开发包，再安装公开发行版，避免同一面板重复注册。自选数据保存在相同的DSH storage domain，版本更新沿用已有数据；不要手工删除profile数据。

## 使用

1. **搜索与自选**：输入证券名称或六位代码，添加自选。最多100个；支持沪深京A股和沪深上市ETF，包括境内上市跨境ETF。不含港美股、场外基金和债券。
2. **报价与成本**：选择标的，查看日线收盘走势及报价源时间。录入每股/每份人民币成本和可选非负整数数量。成本仅为手工备注，估算盈亏不含税费。全页和浮窗共用15秒报价轮询。
3. **选择策略**：内置MA5/20。可导入UTF-8 `.md` / `.txt`，文件不超过128KiB、正文不超过65536字符，预览后保存。
4. **选择模型**：目录直接读取你已在DSH配置的文本模型。未选模型时默认策略提供确定性指标计算；自定义文档策略需选择模型。模型目录失败可原地刷新。
5. **运行分析**：点击「发送所列数据并分析」。仅发送当前标的的已保存成本/数量、所选策略和行情快照。报告保存策略正文及SHA256、源时间、日线来源、实际模型和生成时间，可复制或下载Markdown。改变成本、数量、策略或模型会标记旧报告。

## MA5/20方法

至少需要21根已收盘日线，才能比较上一日与当前的MA5/MA20。MA为算术平均。上一日MA5≤MA20、当前MA5>MA20为金叉；反向跨越为死叉。没有交叉只描述均线关系，不补发历史信号。当日15:05前排除当日日线。

当前日线未复权，分红除权可能形成机械交叉，必须核对公司行动。这个方法没有经过盈利性证明。研究报告不等于成交建议或收益承诺。

## 数据来源与权限

搜索与未复权日线来自东方财富公开端点，报价优先腾讯公开行情，主源缺失或失败的标的向东方财富补查，保留实际来源和源时间。每位使用者的本机Host直接请求数据源，发行包不包含、也不集中分发历史行情库。公开端点可能延迟、限流或变更，没有交易所实时服务SLA；源更新时间不等于成交时刻。交易时段标签按北京时间工作日估算，不含节假日日历。失败保留旧报价并提示异常。

自选、成本、策略和报告保存在当前DSH profile，重新打开页面仍保留。不同浏览器页面的修改需刷新同步。插件不连接券商、不读账户、不下单。模型没有财报、新闻或PE/PB的隐含数据访问权，策略依赖缺失字段时需列出缺口。

完整数据流见 [PRIVACY.md](PRIVACY.md)。配套agent工具调用可读取包含成本、策略及报告的状态到当前会话；调用分析也会向选定模型发送快照，使用前应了解该会话与提供方的数据处理方式。软件代码使用MIT许可证；数据源使用权不因代码许可证而获得。[LICENSE](LICENSE)

## 开发与验证

要求Node.js 22.18+。先安装依赖，再运行：

```
npm install --ignore-scripts
npm test
npm run check
```

实网行情测试可选：

```
DSH_CN_MARKET_LIVE=1 node --experimental-test-isolation=none --test market.test.mjs
```

26项回归覆盖均线、未来数据、存储、文档、模型错误与认证请求路由，实网测试另需数据源可用。最新验证范围与未完成的浏览器验收见 [VERIFICATION.md](VERIFICATION.md)。没有伪造UI截图；市场截图应从实际安装页采集。

## English

A domestic A-share and listed ETF research workspace for DeepSeek Harness. Manage a watchlist and manual costs, poll public quotes every 15 seconds, import Markdown/text strategies, and request an analysis from a text model already configured in DSH. Includes deterministic MA5/20 calculations, a floating monitor and local light/dark/DSH appearance. Quotes can be delayed. No brokerage access or order execution. Selected costs, strategy and market data are sent to the chosen model only on explicit analysis. Software: MIT; market-data rights remain with their providers.
