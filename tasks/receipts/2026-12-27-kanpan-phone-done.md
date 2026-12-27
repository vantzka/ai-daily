# 任务回执：精简看盘支持 Tailscale 手机内网访问与手机端适配

- **类型**：回执
- **任务名**：精简看盘（D:\juejin-kanpan）支持 Tailscale 内网访问 + 手机竖屏适配
- **结果（状态）**：已完成
- **实扣费用**：0 元（不装新软件、不暴露公网端口、不下单、Key 仅读环境变量不进任何文件/截图/日志）
- **手机端验收截图路径**：
  - `tasks/receipts/2026-12-27-kanpan-phone.png`
- **手机访问地址与使用前提**：
  - **手机访问地址**：`http://100.82.238.121:18765/kanpan`（本机电脑继续支持 `http://127.0.0.1:18765/kanpan` 与 Tailscale 地址双入口）
  - **使用前提（4 项需同时满足）**：
    1. 本机电脑保持**开机联网**（不休眠断网）；
    2. 本机**掘金终端保持登录**状态；
    3. 本地看盘服务 `juejin_quote_server.py` 保持**运行中**；
    4. 手机与电脑均已安装并登录**同一 Tailscale 账号**且处于在线状态（走 Tailscale 加密内网，无需暴露公网）。
- **内网安全隔离措施（不暴露公网）**：
  1. **Windows 防火墙规则**：新增入站规则 `JuejinKanpan-Tailscale-18765`，仅放行源网段 `100.64.0.0/10`（Tailscale 内网）访问本地 TCP `18765` 端口，公网与普通局域网均不可达。
  2. **服务端应用层 IP 白名单**：`juejin_quote_server.py` 虽监听 `0.0.0.0:18765` 以同时响应本机与 Tailscale 网卡，但在 `do_GET / do_POST / do_OPTIONS` 入口强制校验客户端来源 IP，仅允许本机回环（`127.0.0.0/8`、`::1`）与 Tailscale 网段（`100.64.0.0/10`、`fd7a:115c:a1e0::/48`），其他来源一律返回 `403 Forbidden`。
- **手机端适配与回归验收**：
  - **前端 API 自适应**：将 `kanpan.html` 中 `API_BASE` 从写死的 `127.0.0.1:18765` 改为自适应 `window.location.origin`，实测通过 `http://100.82.238.121:18765/kanpan` 打开后全部 50 次接口请求均指向 Tailscale 地址且全部返回 `HTTP 200`，控制台 `0` 条 JS 报错。
  - **手机竖屏验收（`390×844`）**：四张卡自动切换为竖排一列（宽度 `355px` 依次向下排列），无横向溢出；价格大字（`34px`）、亮灯提醒（`14.5px`）、综合信号灯（`13.5px`）、概念板块双线分时图均一眼可见。
  - **桌面端回归（`1440×900`）**：四张卡保持一排 4 列等宽等高（4 张卡均为 `width: 296.75px`、`height: 915.05px`、`top: 700.27px`），无回归破坏。
- **文件路径（本次改动清单）**：
  - 修改：`D:\juejin-kanpan\juejin_quote_server.py`（监听 `0.0.0.0:18765` + `_is_allowed_client_ip` 应用层白名单仅放行本机与 Tailscale 网段）
  - 修改：`D:\juejin-kanpan\kanpan.html`（`API_BASE` 自适应 `window.location.origin` + `@media (max-width: 640px)` 手机竖排一列、大字可读、无横向溢出适配）
  - 本机防火墙：入站规则 `JuejinKanpan-Tailscale-18765`（仅放行 `100.64.0.0/10` → TCP `18765`）
  - 验收截图：`tasks/receipts/2026-12-27-kanpan-phone.png`
  - 完成回执：`tasks/receipts/2026-12-27-kanpan-phone-done.md`
- **未完成项**：无
