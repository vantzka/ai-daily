# 完成回执：东财掘金终端连通确认、Tick 落盘脚本与收盘快照验证

- **类型**：回执
- **任务名**：东财掘金终端本地服务验证、实时 Tick 落盘脚本开发与收盘快照实测
- **结果（状态）**：已完成（盘后终端连通、实时订阅空跑、收盘快照落盘与外部可读链路全部验证通过；盘中实时 Tick 滞后待明天 2026-12-23 09:35 后一键实测）
- **完成时间**：2026-12-22 15:16 (+08:00)
- **实扣费用**：0 元（仅订阅行情、不开通交易、不绑卡、不自动下单、未装 C 盘；Token 仅存本机 `D:\juejin-kanpan\.gm_token`，未写入仓库、回执或聊天）

## 1. 终端登录与本地服务状态

- **终端进程**：`D:\juejin-kanpan\app\emgm3.exe` 已登录运行，用户数据目录 `D:\juejin-kanpan\data` 已初始化（含 `base_data`、`basic_data`、`data`、`meta`、`rpc_cache`）。
- **本地服务监听端口**：`7001 / 7002 / 7003 / 7004`（行情/策略服务）及 `127.0.0.1:10110` 均正常监听。
- **SDK 连通验证**（`gm==3.0.194`，C SDK `3.9.12`）：
  - `current()` 快照接口正常返回；
  - `run(mode=MODE_LIVE)` 实测日志输出 `连接行情服务成功`，`subscribe(symbols='SHSE.000001,SZSE.301382', frequency='tick')` 订阅成功，无报错、5 秒超时后正常退出。
- **本机 Token 存放**：仅保存在本机 `D:\juejin-kanpan\.gm_token`（40 字符，未入库、未打印、剪贴板已清空）。

## 2. 脚本路径（均在 D 盘，未修改看盘页本身）

- **主脚本**：`D:\juejin-kanpan\juejin_tick_feed.py`
  - 支持 `--mode live`（盘中实时 Tick 订阅，自动记录本地收到时间、行情时间、最新价、滞后秒数及新浪同刻对照价）与 `--mode snapshot`（随时拉取当前/收盘快照）。
  - 原子写入 JSON（`.tmp` -> `os.replace`）并追加 CSV / JSONL，保证外部看盘页随时只读不读到半截文件。
- **明天盘中一键验证批处理**：`D:\juejin-kanpan\run_live_tick_verify.bat`
- **快照测试批处理**：`D:\juejin-kanpan\run_snapshot_test.bat`

## 3. 落盘文件路径与外部可读验证

- **今日收盘快照落盘文件**：
  - JSON：`D:\juejin-kanpan\output\snapshot_latest.json`（含 `is_live_intraday_tick: false` 明确标识）
  - CSV：`D:\juejin-kanpan\output\snapshot_latest.csv`（UTF-8 BOM，含 16 个标准字段）
- **明天盘中实时 Tick 落盘文件（运行 `--mode live` 时自动生成）**：
  - 最新状态 JSON（供精简看盘页轮询读取）：`D:\juejin-kanpan\output\ticks_latest.json`
  - 全量明细 CSV：`D:\juejin-kanpan\output\ticks_live.csv`
  - 全量明细 JSONL：`D:\juejin-kanpan\output\ticks_live.jsonl`
- **外部可读验证**：已通过独立 Python 进程直接读取 `snapshot_latest.json` 与 `snapshot_latest.csv`，字段与数值完整可解析，可直接喂精简看盘页（本次未改动看盘页任何文件）。

## 4. 今日（2026-12-22 盘后）实测结果

> **明确声明**：测试时间在 `15:14`–`15:15`（A 股 15:00 已收盘）。`--mode live` 订阅 `SHSE.000001,SZSE.301382` 实测 5 秒内**收到 0 条实时 Tick**（符合盘后预期）。以下为 `current()` 收盘快照与新浪源同刻对照结果，**仅用于验证取数与落盘链路，不代表盘中实时 Tick 延迟**。

| 标的代码 | 名称 | 掘金收盘价 | 掘金行情时间 | 本地收到时间 | 滞后秒数（盘后参考） | 新浪同刻价 | 新浪时间 | 价差 |
| --- | --- | ---: | --- | --- | ---: | ---: | --- | ---: |
| `SHSE.000001` | 上证指数 | `3603.0574` | `2026-12-22T15:02:00.042+08:00` | `2026-12-22T15:14:43.829+08:00` | `763.787` | `3603.0574` | `2026-12-22 15:14:39` | `0.0` |
| `SZSE.301382` | 蜂助手 | `25.65` | `2026-12-22T15:05:00.000+08:00` | `2026-12-22T15:14:43.829+08:00` | `583.829` | `25.65` | `2026-12-22 15:14:15` | `0.0` |

## 5. 明天（2026-12-23 09:35 后）盘中一键验证步骤

1. 确保东财掘金量化终端（`D:\juejin-kanpan\app\emgm3.exe`）已处于登录状态。
2. **方式一（双击一键运行）**：双击 `D:\juejin-kanpan\run_live_tick_verify.bat`（默认订阅 `SHSE.000001,SZSE.301382`，自动采集 **10 条**实时 Tick 或最长运行 90 秒后停止）。
3. **方式二（命令行运行）**：
   ```powershell
   D:\juejin-kanpan\venv\Scripts\python.exe D:\juejin-kanpan\juejin_tick_feed.py --mode live --target-ticks 10 --max-seconds 90
   ```
   - 如需持续运行喂看盘页，将参数改为 `--target-ticks 0 --max-seconds 0`。
4. **验收指标**：查看控制台输出或 `D:\juejin-kanpan\output\ticks_live.csv` / `ticks_latest.json`，确认至少记录 **5 条以上**盘中实时 Tick，核对 `local_recv_time`、`market_time`、`price`、`lag_seconds` 与 `sina_price` 价差，并顺带观察免费版推送频率（是否 3 秒/次）与标的上限。

## 6. 文件路径

- 本完成回执：`E:\ai-daily\tasks\receipts\2026-12-22-juejin2-done.md`
- 本轮接单回执：`E:\ai-daily\tasks\receipts\2026-12-22-juejin2-accept.md`
- 主脚本：`D:\juejin-kanpan\juejin_tick_feed.py`
- 一键批处理：`D:\juejin-kanpan\run_live_tick_verify.bat`、`D:\juejin-kanpan\run_snapshot_test.bat`
- 今日快照落盘：`D:\juejin-kanpan\output\snapshot_latest.json`、`D:\juejin-kanpan\output\snapshot_latest.csv`

## 7. 未完成项

- 盘中实时 Tick 延迟实测（≥5 条 Tick 的真实 `lag_seconds` 与新浪同刻对照）及免费版推送限制核验（50 只/3 秒推送），受今日 15:00 收盘限制，需于明天 **2026-12-23 09:35 后**运行上述一键脚本完成。
