# 任务回执：看盘保活根治 2026-12-28

- **类型**：回执
- **任务名**：看盘保活根治 2026-12-28
- **结果（状态）**：已完成
- **实扣费用**：0 元
- **当前公开链接**：https://legislation-long-disc-garcia.trycloudflare.com/kanpan
- **最新链接同步文件**：`D:\juejin-kanpan\current_public_link.txt`
- **验收截图**：`tasks/receipts/2026-12-28-kanpan-watchdog-done.png`

---

## 一、频繁断开与乱码报错根因

1. **无开机自启与守护进程**：此前系统计划任务与启动文件夹均未配置看盘服务和 `cloudflared` 隧道的自启或保活；机器重启、进程异常退出或用户误关黑框窗口后，服务与隧道不会自动恢复。
2. **隧道未禁用自动更新重启**：旧版 `start_public_tunnel.bat` 启动 `cloudflared.exe` 时未加 `--no-autoupdate`，默认会周期性检查更新并自行重启进程，导致免费临时隧道（`trycloudflare.com`）链接频繁失效变化且无通知。
3. **链接变更无持久化与自动推送**：临时隧道重启产生新链接后，此前没有自动写入 `D:\juejin-kanpan\current_public_link.txt` 及自动推送回执仓库的机制，用户仍访问旧链接必然报错。
4. **`start_public_tunnel.bat` 乱码报错原因**：原文件采用 Unix `LF`（`\n`）换行且含 UTF-8 中文字符，Windows `cmd.exe` 解析批处理时因行尾与编码偏移错位，导致输出乱码并报“不是内部或外部命令”。

---

## 二、根治实施方案（全部部署在 D 盘，不进 C 盘）

1. **修复隧道启动脚本**：重写 `D:\cloudflared\start_public_tunnel.bat` 为标准 Windows `CRLF` + UTF-8 无 BOM 格式，补充 `--no-autoupdate` 参数并消除半角括号/编码解析隐患，干跑验证无任何乱码或报错行。
2. **部署每分钟看门狗保活脚本**：
   - 主脚本：`D:\juejin-kanpan\kanpan_watchdog.ps1`（带全局互斥锁 `Global\JuejinKanpanWatchdogMutex` 防并发重复拉起，已启用 TLS 1.2）。
   - 静默启动包装器：`D:\juejin-kanpan\run_watchdog_hidden.vbs`（通过 `wscript.exe //B //Nologo` 无黑框静默执行，避免每分钟弹框闪烁）。
   - 核心能力：每分钟巡检 `http://127.0.0.1:18765/health` 与 `cloudflared.exe` 进程；任一中断立即自动拉起并记录恢复时长到 `D:\juejin-kanpan\data\watchdog.log`；隧道重启产生新链接时自动写入 `D:\juejin-kanpan\current_public_link.txt` 并推送回执（如 `tasks/receipts/2026-12-28-kanpan-link-update.md`）至 `ai-daily` `main`。
3. **配置开机自启 + 每分钟巡检计划任务**：
   - 任务名：`JuejinKanpanWatchdog`（Windows 任务计划程序，脚本与日志均位于 `D:\juejin-kanpan`）。
   - 触发器：登录自启（`AtLogOn`）+ 每 1 分钟无限期循环触发（`PT1M`）。

---

## 三、实测与断连演练验收记录

### 1. 公开链接权限实测（密码不进文件与截图）
- **演练前原链接**（`https://protected-knit-traditional-spoken.trycloudflare.com/kanpan`）：未登录 `GET /kanpan` 返回 `401` → `POST /auth/login` 返回 `200` → 登录后 `GET /kanpan` 返回 `200` → 写操作 `POST /watchlist/add` 返回 `403`。
- **演练后当前链接**（`https://legislation-long-disc-garcia.trycloudflare.com/kanpan`）：未登录 `GET /kanpan` 返回 `401` → `POST /auth/login` 返回 `200` → 登录后 `GET /kanpan` 返回 `200` → 写操作 `POST /watchlist/add` 返回 `403`。

### 2. 手动杀进程断连恢复演练
| 演练项 | 手动杀进程时间 | 看门狗自动拉起完成时间 | 总中断时长（含等待分钟周期） | 看门狗实际拉起耗时 | 自动产物 |
| --- | --- | --- | --- | --- | --- |
| 杀掉看盘服务（`127.0.0.1:18765`） | `2026-12-28 20:41:40` | `2026-12-28 20:42:40` | **60.18 秒** | **2.15 秒** | `/health` 恢复 200，日志已记录 |
| 杀掉 `cloudflared.exe` 隧道 | `2026-12-28 20:43:00` | `2026-12-28 20:44:05` | **64.76 秒** | **31.75 秒** | 自动更新 `current_public_link.txt` 并自动推送 `tasks/receipts/2026-12-28-kanpan-link-update.md`（commit `f9d3abd`） |

![看盘保活恢复验收截图](2026-12-28-kanpan-watchdog-done.png)

---

## 四、文件路径

- `D:\juejin-kanpan\kanpan_watchdog.ps1`
- `D:\juejin-kanpan\run_watchdog_hidden.vbs`
- `D:\juejin-kanpan\current_public_link.txt`
- `D:\juejin-kanpan\data\watchdog.log`
- `D:\juejin-kanpan\data\watchdog_state.json`
- `D:\cloudflared\start_public_tunnel.bat`
- `tasks/receipts/2026-12-28-kanpan-watchdog-accept.md`
- `tasks/receipts/2026-12-28-kanpan-link-update.md`
- `tasks/receipts/2026-12-28-kanpan-watchdog-done.md`
- `tasks/receipts/2026-12-28-kanpan-watchdog-done.png`

- **未完成项**：无
