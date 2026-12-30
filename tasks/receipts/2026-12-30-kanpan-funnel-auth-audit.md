# 任务回执：Tailscale Funnel 鉴权安全审计、模拟转发实测与路径核查（2026-12-30）

- **类型**：回执
- **任务名**：Tailscale Funnel 鉴权安全审计与加固（开 Funnel 前置安检）
- **结果（状态）**：已完成
- **费用**：实扣 0 元（未开启 Funnel，未改动当前在线隧道）
- **当前在线公开链接**：https://59647c6c8ab4e4.app.lhr.life/kanpan （修复后外部复验 `HTTP 401`，`3620B`，隧道 PID `39836` 未受影响）

---

## 一、后端鉴权判定逻辑（`D:\juejin-kanpan\juejin_quote_server.py`）

后端通过 4 层逻辑区分「本机免密全功能」与「公网隧道密码只读」：
1. **来源 IP 白名单（`_is_allowed_client_ip`，第 1160–1170 行）**：仅允许回环（`127.0.0.0/8`、`::1`）和 Tailscale 内网网段（`100.64.0.0/10`、`fd7a:115c:a1e0::/48`），其余一律 `403`。
2. **本机直连判定（`_is_direct_local`，第 1393–1420 行）**：必须**同时满足** 3 项才判为本机直连（免密 + 可写）：
   - `client_address[0]` 为回环地址；
   - 请求头中**不含任何**反向代理/隧道转发头；
   - `Host` 请求头（去端口小写后）必须是 `127.0.0.1`、`localhost`、`[::1]` 或 `::1`。
3. **非本机读请求强制密码 Cookie 认证（`do_GET`，第 1735–1740 行）**：`not is_local and not _is_authenticated_remote()` 时，页面路由（`/kanpan` 等）返回 `401` + 密码登录页 HTML，其余 API 路由返回 `401` JSON。
4. **非本机写操作一律 403 拒绝（`do_POST`，第 1541–1550 行）**：除 `/auth/login` 与 `/auth/logout` 外，只要 `not self._is_direct_local()`，无论是否已登录密码，所有写接口（`/watchlist/add`、`/watchlist/remove`、`/review/save`、`/discipline`、`/lights`、`/lights/log`、`/ledger/add`、`/ledger/delete`）均直接返回 `403`（`read_only: true`）。

---

## 二、发现的边缘绕过风险与修复情况

- **是否修复**：**已修复**（仅修改 `_is_direct_local()` 转发头黑名单，无结构大改）。
- **修复前风险**：原黑名单仅检查 5 个头（`CF-Connecting-IP`、`CF-Ray`、`CF-Visitor`、`X-Forwarded-For`、`X-Forwarded-Host`）。实测发现：若请求来自 `127.0.0.1`、`Host` 被反代改写为 `127.0.0.1:18765`，且仅携带 `Tailscale-Funnel-Request` / `Tailscale-User-Login` / `X-Forwarded-Proto`（不带 `X-Forwarded-For`/`X-Forwarded-Host`），会被误判为本机直连，导致绕过密码（`GET /kanpan` 返回 `200`）并穿透写接口拦截（`POST /watchlist/add` 进入参数校验返回 `400`）。
- **修复内容**：在 `_is_direct_local()` 中补齐完整转发头黑名单，新增：`X-Forwarded-Proto`、`Forwarded`、`Via`、`X-Real-IP`、`Tailscale-Funnel-Request`、`Tailscale-User-Login`、`Tailscale-User-Name`、`Tailscale-User-Profile-Pic`。
- **生效方式**：通过 `py_compile` 语法检查后，仅重启 `juejin_quote_server.py`（由计划任务 `JuejinKanpanWatchdog` 在 3 秒内无缝拉起），**当前 `localhost.run` 隧道（PID `39836`）未中断、链接未变化**。

---

## 三、本地模拟 Funnel 转发实测状态码记录

| 测试场景 | 请求 | 修复前状态码 | 修复后状态码 | 预期与结论 |
|---|---|---:|---:|---|
| 本机直连（无转发头） | `GET /kanpan` | `200` | `200` | 通过（保持免密） |
| 本机直连（无转发头） | `POST /watchlist/add`（无效代码） | — | `400` | 通过（保持本机可写，参数校验生效） |
| 标准 Funnel 完整头（未登录） | `GET /kanpan` | `401` | `401` | 通过（要求密码） |
| 标准 Funnel 完整头（未登录） | `GET /health` | `401` | `401` | 通过（未登录拦截 API） |
| 标准 Funnel 完整头（未登录） | `POST /watchlist/add` | `403` | `403` | 通过（禁止写操作） |
| 标准 Funnel 完整头（登录） | `POST /auth/login`（正确密码） | `200`（下发 Cookie） | `200`（下发 Cookie） | 通过 |
| 标准 Funnel 完整头（已登录） | `GET /kanpan` | `200` | `200` | 通过（只读看盘） |
| 标准 Funnel 完整头（已登录） | `GET /health` | `200` | `200` | 通过（只读数据） |
| 标准 Funnel 完整头（已登录） | `POST /watchlist/add` | `403` | `403` | 通过（登录后仍禁止写） |
| 标准 Funnel 完整头（已登录） | `POST /ledger/add` | — | `403` | 通过（登录后仍禁止记账写操作） |
| **边缘绕过头**（仅带 `Tailscale-Funnel-Request` + `Tailscale-User-Login` + `X-Forwarded-Proto`，`Host=127.0.0.1:18765`，未登录） | `GET /kanpan` | **`200`（绕过）** | **`401`（已拦截）** | **漏洞已封堵** |
| **边缘绕过头**（同上，未登录） | `POST /watchlist/add` | **`400`（绕过）** | **`403`（已拦截）** | **漏洞已封堵** |
| **边缘绕过头**（同上，已登录） | `GET /kanpan` | — | `200` | 通过（只读看盘） |
| **边缘绕过头**（同上，已登录） | `POST /watchlist/add` | — | `403` | 通过（禁止写操作） |
| 外部公网复验（修复后） | `GET https://59647c6c8ab4e4.app.lhr.life/kanpan` | — | `401`（`3620B`） | 通过（当前隧道未受影响） |

---

## 四、Tailscale 版本、单路径暴露评估与确切待执行命令（未开启）

- **本机 Tailscale 版本**：`1.106.4`（支持 `tailscale funnel` 及 `--set-path` 参数）。
- **能否只暴露 `/kanpan` 路径**：
  - Tailscale CLI 语法上支持 `--set-path=/kanpan`，但**本看盘应用不能只暴露 `/kanpan` 单路径**；
  - 原因：密码登录提交地址 `POST /auth/login` 及看盘页面拉取实时行情的接口（`/quotes`、`/lines`、`/sector-fund`、`/stock-basics`、`/sector-lines`、`/watchlist`、`/briefing`、`/health` 等）均挂载在根路径 `/` 下；若只暴露 `/kanpan`，用户无法登录且页面所有数据接口均会 404。
  - 安全性评估：因后端现已对全路径实行「转发头一律强制公网鉴权 + 未登录全 401 + 写操作全 403」，暴露 18765 根路径在公网侧同样严格受密码保护且完全只读。
- **用户在 Tailscale 后台开启 Funnel 权限后，确切待执行命令**（本次未执行）：
  ```powershell
  tailscale funnel --bg 18765
  ```
  - 生效后永久固定公网地址：`https://desktop-drhck5t.tailf03c06.ts.net/kanpan`
  - 如需随时关闭撤销：`tailscale funnel reset`

---

## 文件路径

- `D:\juejin-kanpan\juejin_quote_server.py`
- `tasks/receipts/2026-12-30-kanpan-funnel-auth-audit.md`

## 未完成项

- 无（审计、加固、全量复测与命令确认均已完成；Funnel 本身按要求未开启，待用户在 Tailscale 后台启用权限并下达指令后再执行落地与 30 分钟稳定性验收）。
