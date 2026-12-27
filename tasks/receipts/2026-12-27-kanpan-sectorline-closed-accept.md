# 任务回执：精简看盘休市个股线与上证线口径对齐（接单确认）

- **类型**：回执
- **任务名**：精简看盘（D:\juejin-kanpan）休市个股线与上证线 12-25 收盘口径对齐
- **结果（状态）**：已接单（开始执行）
- **预计完成时间**：2026-12-27 15:18（约 15 分钟）
- **执行范围**：
  - 仅修改 `D:\juejin-kanpan\kanpan.html`（必要时含 `D:\juejin-kanpan\kanpan_tools.py`）
  - 仅在 `E:\ai-daily\tasks\receipts\` 下提交接单回执、全景验收截图与完成回执
  - 实扣 0 元，不装新软件，Key 不进任何文件/截图/日志
- **文件路径**：
  - `tasks/receipts/2026-12-27-kanpan-sectorline-closed-accept.md`
- **未完成项**：
  - 实拉核对上证指数、蜂助手、创业黑马、中电鑫龙 2026-12-25 收盘涨跌幅（掘金 60 日日线 `daily_bars` 末根 `close/pre_close` 交叉核对同花顺/公开行情）
  - 改造三只个股休市分时图：休市或非当日口径时个股线改画 12-25 收盘涨跌幅参考线（橙色半透明/虚线区分于盘中实线），图例标清「个股 12-25收盘 ±X.XX%」，绝不用 0% 冒充、绝不算背离不报黄框
  - 改造上证卡休市分时图：明确标注口径日期（12-25收盘及涨跌幅），不再画无日期平线
  - 浏览器 `1440×900` 验收四卡一排与功能回归，截取全景图 `tasks/receipts/2026-12-27-kanpan-sectorline-closed.png`
  - 推送截图与完成回执 `tasks/receipts/2026-12-27-kanpan-sectorline-closed-done.md` 到 `main`
