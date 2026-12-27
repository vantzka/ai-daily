# 任务回执：精简看盘公开只读链接带密码

- **类型**：回执
- **任务名**：精简看盘（D:\juejin-kanpan）Cloudflare 免费快速隧道公开只读链接（带密码保护）
- **结果（状态）**：已完成
- **实扣费用**：0 元（Cloudflare Quick Tunnel 免费版，不绑卡、不开付费、不下单；Key 仅读环境变量不进文件/截图/日志）
- **公开只读访问链接（手机浏览器直接打开，无需装 App）**：
  - `https://ftp-not-equilibrium-nowhere.trycloudflare.com/kanpan`
- **访问密码文件位置（严禁进仓库/回执/截图/日志，请在本机打开查看）**：
  - `D:\juejin-kanpan\.kanpan_public_pass`（验收后已重新轮换为全新 10 位随机密码，支持登录一次 30 天内免重复输入；如需更换密码，直接编辑该文件首行保存即实时生效，旧登录态自动失效）
- **验收截图路径（已确认不露密码）**：
  - `tasks/receipts/2026-12-27-kanpan-public.png`
- **隧道软件安装与官方核对（仅装 D 盘，未进 C 盘）**：
  - 安装目录：`D:\cloudflared\cloudflared.exe`
  - 官方来源：`https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe`
  - 版本校验：`cloudflared version 2026.12.2 (built 2026-12-17T05:15 UTC)`
  - 签名与哈希：数字签名 `Valid`（`CN="Cloudflare, Inc."`），SHA256 `6957105ACAF646BD45A85F651057BDE93738A7124DC41D6324F8ABFE530A7264`
- **隧道保活方式与重要说明**：
  1. 链接存活前提：本机电脑保持**开机联网** + **掘金终端登录** + 本地看盘服务 `juejin_quote_server.py` 运行 + `cloudflared` 隧道进程运行，四者均在线时手机浏览器即可随时打开。
  2. **快速隧道域名变化说明（务必注意）**：Cloudflare 免费快速隧道（Quick Tunnel）无需账号绑卡，但**每次重启电脑或重启 `cloudflared` 进程时，生成的 `https://*.trycloudflare.com` 随机子域名会变化**；已提供一键启动脚本 `D:\cloudflared\start_public_tunnel.bat`，重启后双击它即可在黑窗里看到新的 `https://*.trycloudflare.com` 链接（密码文件不变）。
- **安全与验收实测结果**：
  1. **未登录拦截**：未带登录 Cookie 访问公开 `/quotes` 返回 **`401 Unauthorized`**，访问公开 `/kanpan` 弹出深色中文密码登录页。
  2. **带密码只读访问**：通过公开链接密码登录后进入 `/kanpan`，`/health` 返回 `read_only: true`，顶栏显示「只读模式」徽章，页面写操作按钮（添加自选、移除、记一笔、改点位小齿轮、存今日复盘）均已隐藏，四张卡在手机竖屏（`390×844`）竖排一列、行情/亮灯/综合信号灯/新概念板块双线分时图全部正常加载，控制台 `0` JS 报错。
  3. **公开写操作强拦截**：带登录 Cookie 经由公开链接发起 `POST /lights` 与 `POST /ledger/add`，后端均严格返回 **`403 Forbidden`**（`公开访问为只读模式，改点位、记账等写操作仅限本机 127.0.0.1`）。
  4. **本机全功能回归**：本机 `http://127.0.0.1:18765/kanpan` 免密直接进入，`/health` 返回 `read_only: false`，全部写按钮正常可见，桌面 `1440×900` 四卡一排无回归破坏。
- **文件路径（本次改动清单）**：
  - 新增：`D:\cloudflared\cloudflared.exe`、`D:\cloudflared\start_public_tunnel.bat`
  - 本机密码文件：`D:\juejin-kanpan\.kanpan_public_pass`（仅本地存储，不入库）
  - 修改：`D:\juejin-kanpan\juejin_quote_server.py`（新增公开访问密码登录页、HMAC Cookie 会话认证、`_is_direct_local` 严格代理头判定与非本机写操作 `403` 只读拦截）
  - 修改：`D:\juejin-kanpan\kanpan.html`（新增只读模式徽章、隐藏写操作按钮、只读模式下静默停止 `/lights/log` 写上报）
  - 验收截图：`tasks/receipts/2026-12-27-kanpan-public.png`
  - 完成回执：`tasks/receipts/2026-12-27-kanpan-public-done.md`
- **未完成项**：无
