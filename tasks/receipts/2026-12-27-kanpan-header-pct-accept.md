# 任务回执：精简看盘休市卡头涨跌幅口径对齐（接单确认）

- **类型**：回执
- **任务名**：精简看盘（D:\juejin-kanpan）休市卡头价格旁涨跌幅口径对齐
- **结果（状态）**：已接单（开始执行）
- **预计完成时间**：2026-12-27 15:28（约 10 分钟）
- **执行范围**：
  - 仅修改 `D:\juejin-kanpan\kanpan.html`
  - 仅在 `E:\ai-daily\tasks\receipts\` 下提交接单回执、全景验收截图与完成回执
  - 实扣 0 元，不装新软件，Key 不进任何文件/截图/日志
- **文件路径**：
  - `tasks/receipts/2026-12-27-kanpan-header-pct-accept.md`
- **未完成项**：
  - 修改 `renderCard` 卡头价格旁涨跌幅：休市或非当日口径时复用 `getLastDailyClosePct`（`daily_bars` 末根 `close/pre_close` 实算，与图例同源）显示「12-25收盘 ±X.XX%」；拿不到可靠数值时隐藏涨跌幅并标「休市」，绝不显示 `0.00%` 冒充
  - 保持盘中实时涨跌幅与双线同步/背离提示行为不变
  - 浏览器 `1440×900` 回归四卡一排与全部功能（亮灯、量比、止损参考、纪律清单、做T记账本、板块资金面板），控制台 0 报错，截取全景图 `tasks/receipts/2026-12-27-kanpan-header-pct.png`
  - 推送截图与完成回执 `tasks/receipts/2026-12-27-kanpan-header-pct-done.md` 到 `main`
