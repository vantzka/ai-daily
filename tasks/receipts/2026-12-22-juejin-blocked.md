# 卡点回执（Blocked）：东财掘金量化终端需要 EMT 账号登录才能启用行情服务

- **类型**：卡点（blocked）
- **任务名**：安装东财掘金量化免费版终端并验证实时 Tick 行情与落盘
- **结果（状态）**：已阻塞（blocked）
- **上报时间**：2026-12-22 14:58 (+08:00)
- **实扣费用**：0 元（未付费、未开通交易、未绑卡、未替用户注册或填写任何账号/密码/验证码）

## 1. 卡在哪一步

**卡在终端登录鉴权环节**：东财掘金量化终端（`V3.24.2.1`）安装并启动后，首屏强制要求登录 **EMT 账号**，无游客/免登录行情模式。

- **未登录实测结果**：
  - 终端进程 `D:\juejin-kanpan\app\emgm3.exe` 启动后仅停留在登录弹窗，未开启本地行情服务端口；
  - 使用 Python SDK（`gm==3.0.194`）直接调用 `current(symbols='SHSE.000001,SZSE.301382')` 立即失败，返回：
    `GmError: {"status": 1001, "message": "无法连接到终端服务; Connect Failed", "function": "current"}`
  - 按官方规则，需登录终端并在终端内获取个人 `Token` 后，`gm` SDK 才能连接本地终端服务并订阅实时 Tick。

## 2. 卡点页面原文与截图说明

- **终端登录页本地截图**：`D:\juejin-kanpan\emgm3-login-screen.png`（窗口尺寸 `598x486`）
- **终端登录页原文**：
  - 窗口标题与主标题：`东财掘金量化终端`
  - 模式切换：`仿真`（默认选中） | `实盘`
  - 输入框 1：`EMT账号`
  - 输入框 2：`密  码`
  - 主按钮：`快速登录`
  - 底部链接：`仿真申请` | `实盘申请`
  - 左下角提示：`自动登录 请不要在公共电脑上使用"自动登录"功能`
- **官网下载页原文补充**（`https://emt.18.cn/down`）：
  - `账户类型：支持交易账号登录`
  - `交易类型：支持普通，两融业务`
  - `策略开发：支持量化策略交易，策略编辑，投研分析，绩效分析`
  - 业务申请页（`https://emt.18.cn/business/business-apply-all`）`A 仿真` 分类下提供 `掘金测试申请 · 掘金独立端 测试环境试用申请`。
  - 官网下载页未提供免登录免费 Tick 入口。

## 3. 已完成的前置工作（均在 D 盘，未装 C 盘）

1. **官方下载源**：
   - 下载页：`https://emt.18.cn/down`
   - 直链：`https://swdlcdn.eastmoney.com/emquant/eastmoney-public/Emgm3-x64-3.24.2.1.exe`
   - 版本：`V3.24.2.1`（更新日期 `2026-10-23`，大小 `108M`）
   - MD5 校验：`50E1B8422EAD049F9EF2ABF6C75F1C7C`（与官网一致）
2. **安装路径**：`D:\juejin-kanpan\app\emgm3.exe`（静默安装至 D 盘新建目录，未装 C 盘）
3. **Python SDK 环境**：`D:\juejin-kanpan\venv\`（已安装 `gm==3.0.194`）
4. **新浪对照源预检**：`https://hq.sinajs.cn/list=sh000001,sz301382` 已验证可正常返回上证指数与蜂助手实时行情。

## 4. 文件路径

- 本卡点回执：`E:\ai-daily\tasks\receipts\2026-12-22-juejin-blocked.md`
- 接单回执：`E:\ai-daily\tasks\receipts\2026-12-22-juejin-accept.md`
- 官方安装包：`D:\juejin-kanpan\installer\Emgm3-x64-3.24.2.1.exe`
- 终端安装目录：`D:\juejin-kanpan\app\emgm3.exe`
- Python 虚拟环境：`D:\juejin-kanpan\venv\`
- 登录卡点截图：`D:\juejin-kanpan\emgm3-login-screen.png`

## 5. 未完成项与下一步建议

- **未完成项**：
  1. 订阅 `SHSE.000001`、`SZSE.301382` 实测 ≥5 条 Tick、计算滞后秒数并与新浪源同刻对照；
  2. 在 `D:\juejin-kanpan\` 内编写并验证 Tick 落盘 JSON/CSV 脚本；
  3. 实测验证免费版限制（50 只/3 秒推送是否属实）。
- **需用户/策略决策**：
  - 方案 A：由用户本人完成东财掘金仿真账号申请与终端登录（并复制 Token），再继续执行 Tick 实测与落盘验证；
  - 方案 B：若不想注册/登录券商系账号，可评估改用掘金通用官网（`myquant.cn`，同样需手机号注册登录+Token）或其他免登录行情源（如新浪/东财公开 HTTP 轮询）。
