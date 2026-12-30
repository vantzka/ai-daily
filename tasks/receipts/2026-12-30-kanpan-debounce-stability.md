# 任务回执：看盘隧道10:26掉线根因排查、看门狗防抖加固与30分钟稳定性观察

- **类型**：回执
- **任务名**：排查 10:26 隧道切换根因、看门狗防抖加固与 30 分钟稳定性观察
- **结果（状态）**：部分完成（防抖规则已落地生效，但 30 分钟观察期内因免费匿名隧道服务端轮换仍发生 2 次翻链，未达“同一链接稳定 30 分钟不翻”目标）
- **费用**：实扣 0 元
- **观察起止时间**：2026-12-30 10:32:00 — 2026-12-30 11:03:31（共 31.5 分钟）
- **当前有效公开链接**：https://59647c6c8ab4e4.app.lhr.life/kanpan （11:03:31 外部实测 `HTTP/1.0 401 Unauthorized`，`Content-Length: 3620`，标题 `精简看盘 · 密码验证`）

## 一、10:26 `serveo.net` 掉线根因

- 经核查 `D:\juejin-kanpan\data\serveo_tunnel.log`，明确记录：
  `Port forwarding for 24878c4c38a8e9e9-89-31-126-150.serveousercontent.com expired: anonymous tunnels last 10 minutes.`
- 结论：**不是进程崩溃，也不是偶发网络抖动**；`serveo.net` 匿名隧道硬性限时 10 分钟，10:15:13 建立后于 10:25:13 被服务端强制收回端口转发。本地 `ssh.exe`（PID 4844）仍在运行，但公网真实返回 `HTTP 502`，看门狗于 10:25:36 触发重建并切至 `localhost.run`。

## 二、已落地的看门狗防抖规则

已在 `D:\juejin-kanpan\kanpan_watchdog.ps1` 中落地以下防抖机制（不重启当前在线隧道）：
1. **公网可达优先**：单次公网探活超时由 `6s` 放宽至 `12s`（应对免费隧道高峰期限速延迟）；只要当前链接返回 `200` 或 `401`，立即清零连续失败计数，**绝不切换**。
2. **跨轮次连续失败防抖（3 轮 / 约 3 分钟 / 累计 6 次探测）**：
   - 连续失败计数 `consec_pub_fails` 持久化至 `D:\juejin-kanpan\data\watchdog_state.json`；
   - 隧道进程存活时，每轮巡检（1 分钟一次）内部执行 2 次独立 HTTPS 探活（间隔 3 秒，每次超时 12 秒）；
   - 单轮失败仅记 `[DEBOUNCE] (1/3)` / `(2/3)` 并保留原隧道；**仅当连续 3 轮巡检全部失败（`consec_pub_fails >= 3`）**才判定隧道失效并重建；
   - 中间任一轮恢复可达即清零计数。
3. 仅当隧道进程彻底退出且公网不可达时才立即重建。

## 三、30 分钟观察期实测记录（10:32 — 11:03）

- **观察期内翻链次数**：**2 次**（防抖均按预期走满 3/3 轮，排除一过性抖动误切）
  1. **第 1 次翻链（10:48:08）**：`https://1135e9f1528a07.app.lhr.life/kanpan`（自 10:26:09 存活约 **19 分钟**）于 `10:45:37`、`10:46:37`、`10:47:37` 连续 3 轮返回 `HTTP 502` → 10:48:08 切至 `https://e8ef164b4e2646.app.lhr.life/kanpan`；
  2. **第 2 次翻链（10:59:14）**：`https://e8ef164b4e2646.app.lhr.life/kanpan`（存活约 **8.5 分钟**）于 `10:56:37`、`10:57:37`、`10:58:37` 连续 3 轮返回 `HTTP 502` → 10:59:14 切至 `https://59647c6c8ab4e4.app.lhr.life/kanpan`。
- **翻链根本原因**：
  - `localhost.run` 匿名免费隧道（`nokey@localhost.run`）服务端会定期轮换并回收域名（日志提示 `This domain periodically rotates to a new one` 及 `slowed by 61~62 seconds in the past 1 minutes`），回收后本地 `ssh.exe` 虽未退出但公网永久返回 `502`；
  - `cloudflared`（`trycloudflare.com`）在 10:47:59 与 10:58:59 两次重试中依然全部权威 DNS `NXDOMAIN`（官方侧未恢复）；
  - `serveo.net` 匿名隧道硬性限时 10 分钟。

## 四、后续治本建议（0 元免费，需策略/账号确认）

当前三路免费匿名隧道均受限于无账号匿名策略（`trycloudflare.com` DNS 故障 / `localhost.run` 匿名 8–20 分钟轮换 / `serveo.net` 匿名 10 分钟过期），仅靠看门狗防抖无法阻止服务端主动回收。建议从以下 0 元固定方案中择一推进：
1. **开启本机已登录的 Tailscale Funnel**（本机节点已在线，需在 Tailscale 后台启用 Funnel 权限，可获得永久固定 HTTPS 域名、不限速、永不翻链）；
2. **使用 Cloudflare Named Tunnel**（免费账号绑定自定义子域名，绕开 `trycloudflare.com` 临时 DNS 故障）；
3. **为 `localhost.run` 或 `serveo.net` 免费账号绑定本机 SSH 公钥**（解除匿名短时过期限制）。

## 文件路径

- `D:\juejin-kanpan\kanpan_watchdog.ps1`
- `D:\juejin-kanpan\data\watchdog_state.json`
- `D:\juejin-kanpan\data\watchdog.log`
- `D:\juejin-kanpan\current_public_link.txt`
- `tasks/receipts/2026-12-30-kanpan-debounce-stability.md`

## 未完成项

- 尚未实现“同一公开链接稳定 30 分钟以上不翻链”（受限于当前所有免费匿名隧道的服务端轮换/过期策略，需决定是否启用上述 0 元固定域名/绑定账号方案）。
