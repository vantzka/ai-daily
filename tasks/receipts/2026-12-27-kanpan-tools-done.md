# 任务回执：精简看盘四件大白话小工具

- **类型**：回执
- **任务名**：精简看盘（D:\juejin-kanpan）新增四件大白话小工具（盘前一句话简报 / 做T记账本 / 异动解释 / 收盘复盘卡）
- **结果（状态）**：已完成
- **实扣费用**：0 元（未安装新软件、只提醒记录不下单、Key 仅读环境变量 `HITHINK_FINANCE_API_KEY` 且不进任何文件/截图/日志）
- **公告来源说明**：
  - 东方财富公开公告接口 `https://np-anotice-stock.eastmoney.com/api/security/ann`（本地缓存 30 分钟；免费免 Key；查询不到或网络失败严格显示「暂无新公告」，绝不编造）。
  - 实测已拉取三只重点自选真实最新公告：创业黑马（`2026-12-25`）、蜂助手（`2026-12-16`）、中电鑫龙（`2026-12-01`）。
- **四件小工具完成情况**：
  1. **盘前一句话简报**（已完成）：页面顶部自动生成并标注生成时间，含「今日操作一句话结论」、昨日板块资金一句话总结（复用板块面板数据）、三只自选今日 v2 四条线及最新公告标题。
  2. **做 T 记账本**（已完成）：每张股票大字卡右侧新增「记一笔」按钮，点开填方向（卖出/买回）、价格（默认填现价）、股数与可选备注，只存本机 `D:\juejin-kanpan\data\t_ledger.json`（不上传）；自动 FIFO 配对算累计盈亏、配对轮数、胜率、最赚钱标的并生成顶部一句话结论；验收中用创业黑马卖出 `31.29×100` + 买回 `30.00×100` 验证自动算出 `+129.00 元 / 1 轮 / 胜率 100.0%`，截完图后已清空临时模拟记录保持用户账本干净。
  3. **异动解释**（已完成）：实时监测掘金个股近 5 分钟涨跌超 2% 或量比 ≥ 2，触发时调 `GET /anomaly/explain` 查同花顺板块快照判断「板块带动」还是「个股独走」并弹出顶部大白话横幅，同股 30 分钟内不重复弹；验收模拟蜂助手急拉 2.6%，实连同花顺实时快照查得通信服务板块 `-4.56%`，正确给出「蜂助手急拉2.6%，但通信服务板块没跟着涨（-4.56%），是个股独走，别盲目追高。」
  4. **收盘复盘卡**（已完成）：15:00 后打开页面自动展开（盘中默认收起一行，可点击「展开查看」预览），自动记录本机每日灯态触发日志（`D:\juejin-kanpan\data\lights_log.json`），汇总顶部一句话总结、今日每只灯亮几次、当日记账笔数与盈亏、错过提示（亮过灯但未记账的标的）、明天四条线（沿用严谨版 v2 并注明「大白明早盘前会结合隔夜消息复核」）；截完图后已清空临时模拟灯态日志。
- **验收截图路径（4 张）**：
  - 盘前一句话简报：`tasks/receipts/2026-12-27-kanpan-tools-briefing.png`
  - 做 T 记账本（含模拟配对记录）：`tasks/receipts/2026-12-27-kanpan-tools-ledger.png`
  - 异动解释横幅（模拟触发 + 实查同花顺板块）：`tasks/receipts/2026-12-27-kanpan-tools-anomaly.png`
  - 收盘复盘卡（模拟展开含错过提示）：`tasks/receipts/2026-12-27-kanpan-tools-review.png`
- **现有功能回归**：
  - 自选 `4/8`、今日纪律清单（`0/4`）、亮灯严谨版 v2 点位（掘金行情实连后蜂助手 `24.32` 自动触发黄灯「蜂助手快到点位了，留意看」）、板块资金面板均正常，浏览器控制台 0 JS 报错。
- **文件路径（本次改动清单）**：
  - 新增：`D:\juejin-kanpan\kanpan_tools.py`
  - 修改：`D:\juejin-kanpan\juejin_quote_server.py`（挂载 `/briefing`、`/ledger`、`/ledger/add`、`/ledger/delete`、`/anomaly/explain`、`/lights/log`、`/close-review`）
  - 修改：`D:\juejin-kanpan\kanpan.html`（集成四件大白话小工具 UI 与记账弹窗）
  - 本机数据文件（不上传）：`D:\juejin-kanpan\data\t_ledger.json`、`D:\juejin-kanpan\data\lights_log.json`、`D:\juejin-kanpan\data\announcements_cache.json`
  - 验收截图与回执：`tasks/receipts/2026-12-27-kanpan-tools-{briefing,ledger,anomaly,review}.png`、`tasks/receipts/2026-12-27-kanpan-tools-done.md`
- **未完成项**：无
