# 发布到插件市场

公开发行名：`dsh-13yi-genius-game`；显示名称：13亿天才游戏。

本仓库只包含独立插件代码、测试和文档，不包含开发机器的profile、自选、成本、模型密钥、会话或上级量化项目。

## 已核实的市场流程

当前安装的 `dshmarket` 使用 [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin) 目录，向该目录添加一个 `data/plugins/zhongWJCH__dsh-13yi-genius-game.yml` 文件并提交PR。不能通过上传ZIP自动收录。

本仓库 `market/` 中提供对应条目。需要：公开GitHub仓库、真实可用插件、`dsh.bundle`与patch、`dsh-plugin` topic，仓库创建满一天。维护者审核后决定收录。npm可选，当前以GitHub Release预构建`.tgz`分发，不需要安装时运行构建。

贡献规则以[当前贡献指南](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/blob/main/contributing.md)为准（核对日期2026-12-02）。

## 发版

1. 运行 `npm test`、`npm run check`。
2. 运行 `npm pack --ignore-scripts`，核对实际包清单不含个人状态。
3. 将产生的`dsh-13yi-genius-game-1.1.0.tgz`上传GitHub Release `v1.1.0`。
4. 确认README安装地址与Release附件可下载。
5. 提交目录条目，检查CI及仓库一天门槛。PR已提交和Release已发布均不等于已经市场收录。

## 截图

用户已确认本版视觉效果可验收。没有自动生成或伪造UI截图；若需市场截图，从实际DSH浅色/深色工作台采集PNG，放到`assets/`，再添加`screenshots.json`。截图为可选，不能用示意图冒充实际页面。已有SVG插件图标可在DSH显示；目录卡片未单独提供位图时使用GitHub作者头像。

## 许可证与数据

插件代码为MIT。行情提供方的使用条款和数据权利独立于代码许可证；公开端点可能变化或延迟。模型及agent工具数据流详见PRIVACY.md。软件不宣称Apple认证、投资绩效或交易所实时授权。
