# 任务回执：启用 Tailscale Funnel 固定链接（待用户在后台开启 Funnel 权限）

- **类型**：卡点
- **任务名**：启用 Tailscale Funnel 固定链接（https://desktop-drhck5t.tailf03c06.ts.net/kanpan）
- **结果（状态）**：待回复（鉴权审计与加固已全部完成；本机尝试 `tailscale funnel --bg 18765` 时提示 Tailnet 尚未开启 Funnel 权限，需用户在 Tailscale 后台点击启用后继续）
- **费用**：实扣 0 元
- **是否触发人工拍板红线**：否（0 元配置授权，仅需用户在个人 Tailscale 网页后台点击开启 Funnel 开关）

---

## 一、已完成前置项（鉴权审计与加固）

1. **后端鉴权加固与全量模拟实测已通过**（详见 `tasks/receipts/2026-12-30-kanpan-funnel-auth-audit.md`，commit `9682b39`）：
   - 已在 `D:\juejin-kanpan\juejin_quote_server.py` 的 `_is_direct_local()` 中封堵全部反向代理及 Tailscale 转发头（`Tailscale-Funnel-Request`、`Tailscale-User-Login`、`Tailscale-User-Name`、`Tailscale-User-Profile-Pic`、`X-Forwarded-For/Host/Proto`、`Forwarded`、`Via`、`X-Real-IP`、`CF-*`）；
   - 模拟 Funnel 完整头与边缘头实测结果：未登录 `/kanpan` 与 API 均 `401`，登录后只读 `200`，所有写接口（`/watchlist/add`、`/ledger/add` 等）无论是否登录均 `403`；本机无转发头直连保持 `200` 免密可写。
2. **关于「只暴露 `/kanpan`」的架构说明**：
   - 前端登录提交 `POST /auth/login` 与全部行情只读 API（`/quotes`、`/lines`、`/sector-fund`、`/stock-basics`、`/watchlist`、`/health` 等）均挂载在根路径 `/` 下；若仅暴露 `/kanpan` 单路径会导致无法登录且行情全 404；
   - 因后端已对全路径实施严格鉴权（未登录全 401、写接口全 403），采用 `tailscale funnel --bg 18765` 暴露根路径在安全上完全等价且功能完整。

---

## 二、卡点原因与用户后台确切点击步骤（预计耗时 30 秒，0 元）

执行 `tailscale funnel --bg 18765` 返回：
`Funnel is not enabled on your tailnet.`

请用户在浏览器中登录自己的 **Tailscale 管理后台**，按以下任一方式开启 Funnel 权限（**全程 0 元免费**）：

### 方式一（最快，一步直达）
- 打开本次会话窗口中给出的 Tailscale 官方一键启用链接（`login.tailscale.com/f/funnel?...`），登录你的 Tailscale 账号后，页面会弹出「Enable Funnel」确认提示，点击 **Enable** 即可自动完成 HTTPS 证书与 ACL 配置。

### 方式二（手动后台点击，3 步）
1. **开启 MagicDNS 与 HTTPS 证书**：
   - 打开 `https://login.tailscale.com/admin/dns`；
   - 确认 **MagicDNS** 已处于开启状态；
   - 页面往下拉到 **HTTPS Certificates** 区域，点击 **Enable HTTPS** 按钮。
2. **为本机开启 Funnel 权限**：
   - 打开 `https://login.tailscale.com/admin/acls`（Access Controls）；
   - 在策略 JSON 的 `nodeAttrs` 中确认包含 Funnel 权限（若使用方式一的官方链接会自动添加，无需手改），保存 **Save**。
3. **完成告知**：
   - 后台开启后回复一声「已开 Funnel」，本机立即执行：
     `tailscale funnel --bg 18765`
   - 随后立即外部实测 `https://desktop-drhck5t.tailf03c06.ts.net/kanpan`（未登录 `401` 密码页、登录后只读、写操作 `403`），并进入 **30 分钟连续稳定观察**后推最终回执，同时保留当前在线隧道直至 Funnel 验收通过后再无缝切管。

---

## 文件路径

- `D:\juejin-kanpan\juejin_quote_server.py`
- `tasks/receipts/2026-12-30-kanpan-funnel-auth-audit.md`
- `tasks/receipts/2026-12-30-kanpan-funnel-enable.md`

## 未完成项

- 等待用户在 Tailscale 后台点击启用 Funnel 权限；
- 权限开启后执行 `tailscale funnel --bg 18765`、外部实测 `401` 密码页，并完成同一固定链接连续稳定 30 分钟的终验与回执推送。
