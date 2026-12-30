# 任务回执：看盘隧道免费稳定化评估方案与掉线根因审计（2026-12-30）

- **类型**：回执
- **任务名**：看盘隧道免费稳定化（根因审计 + 看门狗防抖 + 免费固定域名方案评估）
- **结果（状态）**：部分完成（今早翻链根因已查清、看门狗防抖已上线、免费固定域名方案已评估完备；因当前所有无账号匿名免费隧道均存在服务端短时回收/DNS 故障，需先拍板启用下述 0 元固定域名方案之一，落地后再完成同一链接 30 分钟稳定验证）
- **费用**：实扣 0 元（只出方案，未产生任何费用；付费选项已单列报批）
- **当前在线有效链接**：https://59647c6c8ab4e4.app.lhr.life/kanpan （11:04 实测 `HTTP 401`，`3620B`，响应 `9.16s`，未中断当前在线隧道）

---

## 一、今早频繁翻链根因审计（09:15 — 10:59）

| 序号 | 时间 | 链接域名 | 提供商 | 实际原因 |
|---|---|---|---|---|
| 1 | 09:15:03 | `nationally-responses-imports-may.trycloudflare.com` | Cloudflare Quick Tunnel | Cloudflare 权威 DNS 返回 `NXDOMAIN`（`edgeReady=False`），旧看门狗未校验公网可达即推送死链 |
| 2 | 09:22:03 | `mother-platforms-independently-developing.trycloudflare.com` | Cloudflare Quick Tunnel | 同上，权威 DNS 持续 `NXDOMAIN` |
| 3 | 09:25:54 | `30664f6cab45e8.app.lhr.life` | `localhost.run`（匿名） | 调试期 `git push` 无超时卡住 35 分钟，期间匿名会话到期 |
| 4 | 10:03:08 | `8e44739dc8bad3.app.lhr.life` | `localhost.run`（匿名） | 旧看门狗 6s 超时且无跨轮防抖，10:03:47 单次超时（`code=0`）误杀 |
| 5 | 10:15:13 | `24878c4c38a8e9e9-89-31-126-150.serveousercontent.com` | `serveo.net`（匿名） | `serveo.net` 匿名隧道硬性限时 10 分钟（日志明示 `anonymous tunnels last 10 minutes`），10:25:13 服务端回收返回 502 |
| 6 | 10:26:09 | `1135e9f1528a07.app.lhr.life` | `localhost.run`（匿名） | 防抖已生效，但服务端约 19 分钟后主动轮换回收域名，10:45–10:47 连续 3 轮 502 后切换 |
| 7 | 10:48:08 | `e8ef164b4e2646.app.lhr.life` | `localhost.run`（匿名） | 服务端约 8.5 分钟后主动轮换回收域名，10:56–10:58 连续 3 轮 502 后切换 |
| 8 | 10:59:14 | `59647c6c8ab4e4.app.lhr.life` | `localhost.run`（匿名） | 当前在线（高峰期限速 `61~62s/min`，单次响应 4–9s） |

**核心结论**：
- **软件侧抖动误切已彻底治好**（防抖上线后 10:32–11:04 无任何一次误切，且 9.16s 慢响应也能稳住不翻）；
- **剩余翻链 100% 来自「无账号匿名免费隧道」的服务端硬限制**（`trycloudflare.com` 当日权威 DNS 故障、`serveo` 匿名 10 分钟过期、`localhost.run` 匿名 8–20 分钟轮换）。

---

## 二、已落地的看门狗防抖机制（`D:\juejin-kanpan\kanpan_watchdog.ps1`）

1. **公网可达优先，可达绝不切换**：单次公网探活超时放宽至 `12s`；只要返回 `200` 或 `401`，立即将 `consec_pub_fails` 归零，保持原链接不动。
2. **跨轮次连续失败防抖（3 轮 / 约 3 分钟 / 累计 6 次独立探测）**：
   - 每轮巡检（1 分钟）内部隔 `3s` 执行 2 次独立 HTTPS 探测；
   - 隧道进程存活时，前 2 轮失败仅记录 `[DEBOUNCE] (1/3)` / `(2/3)`，不切换；
   - 仅当连续 3 轮巡检全败（`consec_pub_fails >= 3`）或隧道进程彻底退出且公网不可达时才触发重建。
3. **推送防阻塞**：`git pull` / `git push` 已增加 `lowSpeedTime=15s` 超时保护。

---

## 三、免费固定域名方案评估对比（0 元 vs 需报批付费项）

| 方案 | 费用 | 是否固定域名 | 稳定性 / 限速 | 家里人免装软件直开 | 本机现状与前置条件 | 推荐度 |
|---|---|---|---|---|---|---|
| **方案 A：Tailscale Funnel（首推）** | **0 元** | **永久固定**（`https://desktop-drhck5t.tailf03c06.ts.net/kanpan`） | 极高，官方 HTTPS，无 10 分钟轮换，无免费层排队限速 | **支持**（任意手机/电脑浏览器直接打开，无需装 Tailscale） | 本机已安装并在线登录 Tailscale（`desktop-drhck5t`），仅需用户在 Tailscale 网页后台一键开启 Funnel 权限（0 元），之后本机一条命令 `tailscale funnel --bg 18765` 即可永久生效 | **★★★★★ 强烈推荐** |
| **方案 B：Cloudflare Named Tunnel** | **0 元**（需已有域名；若无域名则买域需花钱，见下方报批项） | **永久固定**（自定义子域名如 `kanpan.yourdomain.com`） | 极高，绕开 `trycloudflare.com` 临时 DNS 故障 | **支持** | 本机 `~/.cloudflared` 无凭证；需用户已有托管在 Cloudflare 的域名并在本机执行 `cloudflared tunnel login` 授权一次 | **★★★★☆**（有现成域名时最佳） |
| **方案 C：Tailscale 内网直连（已有）** | **0 元** | **永久固定**（`http://100.82.238.121:18765/kanpan`） | 极高，点对点直连无中转限速 | 需访问端安装并登录同一 Tailscale 账号 | 本机已在线（`100.82.238.121`），`muse` 节点已在同一网络内 | **★★★☆☆**（适合本人设备，不适合未装 App 的家人） |
| **方案 D：`localhost.run` / `serveo.net` 免费账号绑 SSH Key** | **0 元** | 仍为随机子域（或有限保留），但取消 10 分钟匿名硬过期 | 中等，仍受高峰期免费层带宽限速（60s/min 排队） | **支持**（`serveo` 免费版浏览器首开有警告页） | 需用户注册免费账号并上传本机 SSH 公钥 | **★★☆☆☆**（临时过渡，非终极方案） |
| **方案 E（付费需报批）：购买独立域名 + Cloudflare Named Tunnel / 付费隧道（如 ngrok / localhost.run Pro）** | **需花钱**（域名约 10–70 元/年；付费隧道约 $8–$10/月） | 永久固定 | 极高 | **支持** | **触发花钱红线，必须用户拍板报批**，本次不执行 | 仅在无免费方案可用时考虑 |

### 推荐落地路径（实扣 0 元）
1. **首选方案 A（Tailscale Funnel，0 元）**：
   - 本机 Tailscale 已登录且在线，零新增客户端、零域名费用、零轮换掉线、家人手机直接点开。
   - **唯一需要用户配合的一步**：在 Tailscale Admin Console（ACL / DNS 页面）点开 HTTPS Certificates + Funnel 开关；开启后由本机执行 `tailscale funnel --bg 18765` 并配置看门狗检测，随后即可完成**同一固定链接连续 30 分钟外部实测不翻链**验收。
2. **备选方案 B（Cloudflare Named Tunnel，0 元前提：已有域名）**：若用户已有托管在 Cloudflare 的域名，可改为登录 Cloudflare 命名隧道。

---

## 文件路径

- `D:\juejin-kanpan\kanpan_watchdog.ps1`
- `D:\juejin-kanpan\ssh_tunnel_runner.py`
- `D:\juejin-kanpan\data\watchdog.log`
- `D:\juejin-kanpan\data\watchdog_state.json`
- `D:\juejin-kanpan\current_public_link.txt`
- `tasks/receipts/2026-12-30-kanpan-debounce-stability.md`
- `tasks/receipts/2026-12-30-kanpan-free-stabilization-plan.md`

## 未完成项

- 等待拍板确认免费固定域名方案（推荐 **方案 A：Tailscale Funnel，0 元**；若选方案 B 需提供已有 Cloudflare 域名），落地后立即执行同一链接稳定 30 分钟的外部可达验收。
