# 完成回执：精简看盘桌面图标与智能一键启动器

- **类型**：回执
- **任务名**：制作精简看盘自定义图标、防重复启动器与桌面快捷方式『精简看盘.lnk』并完成两次双击实测
- **结果（状态）**：已完成
- **完成时间**：2026-12-23 11:24 (+08:00)
- **实扣费用**：0 元（仅订阅行情、不开通交易、不绑卡、不下单；除桌面 `.lnk` 本身外零文件进 C 盘；Token 仅存本机 `D:\juejin-kanpan\.gm_token`，未进聊天/仓库/回执）

## 1. 桌面快捷方式实际路径与图标

- **实际桌面目录**（`[Environment]::GetFolderPath('Desktop')`）：`C:\Users\Administrator\Desktop`
- **快捷方式路径**：`C:\Users\Administrator\Desktop\精简看盘.lnk`
- **快捷方式属性**：
  - 目标：`C:\Windows\System32\wscript.exe //B //Nologo "D:\juejin-kanpan\launch_kanpan.vbs"`
  - 工作目录：`D:\juejin-kanpan`
  - 自定义图标：`D:\juejin-kanpan\kanpan_icon.ico,0`（自制 256/64/48/32 多尺寸 PNG-in-ICO：深海蓝圆角底 + 亮青边框 + 红绿三根 K 线蜡烛 + 右上角发光绿灯，非白纸/默认 bat 图标）

## 2. 启动器路径与防重复逻辑（全部在 `D:\juejin-kanpan\`）

- **静默入口**：`D:\juejin-kanpan\launch_kanpan.vbs`（隐藏无黑窗拉起 PowerShell，不挡屏）
- **核心启动器**：`D:\juejin-kanpan\launch_kanpan.ps1`
  1. **防并发互斥锁**：通过系统命名互斥锁 `Global\JuejinKanpanLauncherMutex` 防止连续快速双击并发起两个服务。
  2. **先探 `/health`**：直连 `http://127.0.0.1:18765/health`（强制 `Proxy = $null` 绕过系统代理，1.5s 超时）；若已通，直接调用 `explorer.exe http://127.0.0.1:18765/kanpan` 用默认浏览器打开，**绝不重复起服务**。
  3. **按需后台拉起**：若未通且 `18765` 无监听进程，后台隐藏（`-WindowStyle Hidden`）启动 `D:\juejin-kanpan\venv\Scripts\python.exe D:\juejin-kanpan\juejin_quote_server.py --config D:\juejin-kanpan\watchlist.json`，日志输出至 `D:\juejin-kanpan\data\quote_server.log`。
  4. **30 秒就绪等待与大白话兜底**：每秒轮询 `/health` 最长 30 秒，就绪即开浏览器；若 30 秒超时则记录错误至 `D:\juejin-kanpan\data\launcher.log` 并弹窗提示检查东财掘金量化终端是否已打开并登录。

## 3. 两次模拟双击实测结果与单监听进程证据

1. **前置清场**：停止原服务与采集子进程，确认 `Get-NetTCPConnection -LocalPort 18765 -State Listen` 为 **`0`** 个监听进程。
2. **第一次双击 `.lnk`**（`11:22:17`，通过 Windows `ShellExecuteEx` 直接启动 `C:\Users\Administrator\Desktop\精简看盘.lnk`）：
   - 后台自动拉起服务，无黑窗弹出；
   - 默认浏览器（Google Chrome）自动打开 `http://127.0.0.1:18765/kanpan`，页面顶部绿灯 `正常 · 掘金实时 (2只 · 新鲜)`；
   - 监听检查：`CLICK1_LISTEN_COUNT=1 PIDS=45984`。
3. **第二次双击 `.lnk`**（`11:22:45`，再次直接启动 `C:\Users\Administrator\Desktop\精简看盘.lnk`）：
   - 启动器立刻探测到 `18765` 已就绪，直接用默认浏览器再开一页，**未起第二个服务**；
   - 监听检查：`CLICK2_LISTEN_COUNT=1 PIDS=45984`（**仍为唯一 PID `45984`**）；
   - `/health` 实时复核：`status=ok`、`bind=127.0.0.1:18765`、`subscribed=True`、`collector_alive=True`、`total_ticks=7`（随后持续增长至 `18+`）。

### `D:\juejin-kanpan\data\launcher.log` 实测片段
```text
[2026-12-23 11:22:17] Launcher invoked.
[2026-12-23 11:22:20] Health down and port 18765 not listening. Starting quote server in background...
[2026-12-23 11:22:32] Service ready after 10s (status=starting). Opening browser.
[2026-12-23 11:22:45] Launcher invoked.
[2026-12-23 11:22:45] Health already reachable (status=starting). Opening browser directly.
```

## 4. 两张实测截图路径

1. **桌面『精简看盘』自定义图标**：`tasks/receipts/2026-12-23-juejin8-desktop.png`（左侧最下方，深海蓝圆角 K 线+绿灯自定义图标）
2. **双击打开的 Chrome 看盘页**：`tasks/receipts/2026-12-23-juejin8-opened.png`（可见两次双击打开的两个 `精简看盘 · 掘金免费行情` 标签页、顶部绿灯 `正常 · 掘金实时` 与实时行情）

![桌面精简看盘自定义图标](./2026-12-23-juejin8-desktop.png)
![双击快捷方式打开的精简看盘页](./2026-12-23-juejin8-opened.png)

## 5. 文件路径

- 本完成回执：`E:\ai-daily\tasks\receipts\2026-12-23-juejin8-done.md`
- 本轮接单回执：`E:\ai-daily\tasks\receipts\2026-12-23-juejin8-accept.md`
- 两张实测截图：`E:\ai-daily\tasks\receipts\2026-12-23-juejin8-desktop.png`、`E:\ai-daily\tasks\receipts\2026-12-23-juejin8-opened.png`
- 桌面快捷方式：`C:\Users\Administrator\Desktop\精简看盘.lnk`
- D 盘启动器与图标：`D:\juejin-kanpan\launch_kanpan.ps1`、`D:\juejin-kanpan\launch_kanpan.vbs`、`D:\juejin-kanpan\kanpan_icon.ico`、`D:\juejin-kanpan\data\launcher.log`

## 6. 未完成项

- 无
