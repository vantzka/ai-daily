# 任务回执：精简看盘公开链接用户指定密码核验与修复

- **类型**：回执
- **任务名**：精简看盘公开只读链接按用户指定密码生效与登录页手机适配加固
- **结果（状态）**：已完成
- **实扣费用**：0 元
- **核验与修复说明**：
  - 已核对本机密码文件 `D:\juejin-kanpan\.kanpan_public_pass` 第一行已按用户指定设置（无 BOM、无多余空格，密码原文未进入任何仓库/回执/截图/日志）。
  - 在 `juejin_quote_server.py` 登录页密码框补充 `autocapitalize="none" autocorrect="off" spellcheck="false"` 及 `credentials: "same-origin"`，防止手机键盘自动首字母大写导致密码校验失败，并平滑重启看盘服务（未重启 `cloudflared`，公开链接地址保持不变：`https://ftp-not-equilibrium-nowhere.trycloudflare.com/kanpan`）。
  - **重启后实测全部通过**：
    1. 错误密码登录公开链接 → **`HTTP 401`**
    2. 用户指定密码登录公开链接 → **`HTTP 200`**，随后访问 `/kanpan` 与 `/quotes`（4 只标的）均返回 **`HTTP 200`**
    3. 登录后经由公开链接发起写操作（`POST /lights`、`POST /ledger/add`）→ 全部返回 **`HTTP 403`** 只读拦截
- **文件路径**：
  - 本机密码文件：`D:\juejin-kanpan\.kanpan_public_pass`（仅本地存储，不入库）
  - 修改：`D:\juejin-kanpan\juejin_quote_server.py`（登录页防手机自动大写与 `same-origin` 凭据加固）
  - 完成回执：`tasks/receipts/2026-12-27-kanpan-pass-fix-done.md`
- **未完成项**：无
