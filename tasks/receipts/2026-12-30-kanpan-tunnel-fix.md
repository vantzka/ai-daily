# 任务回执：看盘公开链接无法访问排查与隧道容灾恢复（2026-12-30）

- **类型**：回执
- **任务名**：排查并恢复看盘公开链接（ERR_CONNECTION_CLOSED）及看门狗多隧道容灾升级
- **结果（状态）**：已完成
- **完成时间**：2026-12-30 10:16
- **费用**：实扣 0 元（全链路免费方案）
- **当前有效公开链接**：https://24878c4c38a8e9e9-89-31-126-150.serveousercontent.com/kanpan
- **原失效链接**：https://nationally-responses-imports-may.trycloudflare.com/kanpan

## 根因定位

1. **本地看盘服务正常**：`127.0.0.1:18765` 监听正常，`/health` 返回 `status: ok`、`gm_connected: true`、`collector_alive: true`、`lines_ready: true`，实时行情持续刷新。
2. **Cloudflare Quick Tunnel 动态 DNS 侧故障**：多次拉起 `cloudflared`（含 QUIC 与 HTTP/2 协议），虽然本地显示 `Registered tunnel connection`，但 Cloudflare 权威 DNS（`1.1.1.1`、`8.8.8.8`、`223.5.5.5`）对新生成的多个 `*.trycloudflare.com` 域名均持续返回 `Status: 3 (NXDOMAIN)`，导致外部访问直接断连（`ERR_CONNECTION_CLOSED`）。
3. **原看门狗盲区**：旧版 `kanpan_watchdog.ps1` 仅检查 `cloudflared.exe` 进程是否存在，未校验公网可达性，也无备选免费隧道切换机制，导致将 `edgeReady=False` 的死链推送出去后不再自愈。

## 修复与加固措施

1. **新增无缓冲防 EOF 隧道守护器**：新建 `D:\juejin-kanpan\ssh_tunnel_runner.py`，保持 stdin 管道不触发 EOF，实时无缓冲落盘隧道输出日志。
2. **升级看门狗为「进程 + 公网可达双检 + 三层免费隧道自动容灾」**：更新 `D:\juejin-kanpan\kanpan_watchdog.ps1`：
   - 优先尝试 `cloudflared`（仅在公网验证可达时采用，不再推送 `edgeReady=False` 死链）；
   - 若 `trycloudflare.com` 不可达，自动降级切换免费 SSH HTTPS 隧道（`localhost.run` → `serveo.net`）；
   - 每分钟巡检进程存活与公网端点可达性，掉线自动重连并同步更新 `current_public_link.txt` 与推送回执；
   - 为 `git pull` / `git push` 增加低速超时保护，避免阻塞看门狗互斥锁。
3. **保留完整公网安全认证**：`juejin_quote_server.py` 的 `_is_direct_local()` 严格校验回环地址、代理转发头及 `Host`，通过新隧道访问仍强制要求 `.kanpan_public_pass` 密码验证并处于公开只读模式。

## 外部可达性验证

- **隧道进程**：`ssh.exe`（PID 4844，由计划任务 `JuejinKanpanWatchdog` 独立托管）稳定在线。
- **公网 DNS（Cloudflare DoH）**：`24878c4c38a8e9e9-89-31-126-150.serveousercontent.com` 解析 `Status: 0`，返回公网 IP `37.27.37.254`。
- **外部 HTTPS 验证**：请求 `https://24878c4c38a8e9e9-89-31-126-150.serveousercontent.com/kanpan` 返回 `HTTP/1.1 401 Unauthorized`、`Content-Length: 3620`、页面标题 `精简看盘 · 密码验证`（命中公开只读登录页，链路畅通）。

## 文件路径

- `D:\juejin-kanpan\ssh_tunnel_runner.py`
- `D:\juejin-kanpan\kanpan_watchdog.ps1`
- `D:\juejin-kanpan\current_public_link.txt`
- `tasks/receipts/2026-12-30-kanpan-link-update.md`
- `tasks/receipts/2026-12-30-kanpan-tunnel-fix.md`

- **未完成项**：无
