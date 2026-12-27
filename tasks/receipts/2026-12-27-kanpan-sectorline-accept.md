# 任务回执：精简看盘个股卡加相关板块同步线（接单确认）

- **类型**：回执
- **任务名**：精简看盘（D:\juejin-kanpan）个股大字卡新增相关板块同步线
- **结果（状态）**：已接单（开始执行）
- **预计完成时间**：2026-12-27 14:30（约 20 分钟）
- **执行范围**：
  - 仅修改 `D:\juejin-kanpan\kanpan_tools.py`、`juejin_quote_server.py` 与 `kanpan.html`
  - 仅在 `E:\ai-daily\tasks\receipts\` 下提交接单回执、全景验收截图与完成回执
  - 实扣 0 元，不装新软件，Key 仅从环境变量 `HITHINK_FINANCE_API_KEY` 读取，不进任何文件/截图/日志
- **文件路径**：
  - `tasks/receipts/2026-12-27-kanpan-sectorline-accept.md`
- **未完成项**：
  - 查证蜂助手（301382）、创业黑马（300688）、中电鑫龙（002298）在同花顺板块目录/成分归属并实测快照数值
  - 实现 `GET /sector-lines` 接口（60 秒缓存刷新、失败保留上次值+时间不报错）
  - 在三张个股卡加入相关板块同步线（板块名、板块涨跌、与个股涨跌差、大白话判同向/背离、背离超 3 个百分点变黄提醒、标注板块数据时间；上证卡不加）
  - 浏览器验收四卡一排全景截图 `tasks/receipts/2026-12-27-kanpan-sectorline.png` 与全功能回归
  - 推送截图与完成回执 `tasks/receipts/2026-12-27-kanpan-sectorline-done.md` 到 `main`
