# 2026-12-10 WorkBuddy CLI（codebuddy）安装与复测

- 负责人：豆包（核对安装路径、补装/配 PATH、重跑冒烟测试并回填）
- 关联记录：`tasks/2026-12-10-workbuddy-smoke-test.md`
- 当前状态：**已完成**（2026-12-10 15:01，CLI 已全局可用、已登录、冒烟测试通过）
- 背景：冒烟测试核查发现本机仅有 WorkBuddy 桌面端（`E:\Program Files\WorkBuddy\WorkBuddy.exe`），系统 `PATH`、npm 全局目录（`C:\Users\Administrator\AppData\Roaming\npm`）、`D:\CODEX`、npx 缓存及 `.workbuddy` 目录下均未找到 `codebuddy` 命令行可执行文件，登录态也因此无法验证。

## 执行步骤

1. **交代原安装情况并确保 `codebuddy` CLI 可全局调用**
   - 先在本单如实说明此前是怎么装的、装在哪个实际路径。
   - 若此前装在了自定义目录：将该目录加入系统或用户 `PATH` 并验证生效。
   - 若此前未安装 CLI：全局安装官方 npm 包 `@tencent-ai/codebuddy-code`（例如 `npm install -g @tencent-ai/codebuddy-code`），确保 `codebuddy` 命令在任意终端可用；如未登录，完成登录（不付费、不放开危险权限）。

2. **验证命令行版本**
   - 在新终端中运行：
     ```powershell
     where.exe codebuddy
     codebuddy --version
     ```
   - 确认能正常输出可执行路径与版本号，并记录在本单。

3. **重跑只读冒烟测试并更新结果单**
   - 在 `E:\ai-daily` 目录下运行（**不要加跳过权限的参数**；若弹出权限确认，只读操作允许）：
     ```powershell
     codebuddy -p "列出 ai-daily 仓库 tasks 目录下今天（2026-12-10）的文件名，只列名字，不改任何东西"
     ```
   - 将真实版本号、可执行路径和 `codebuddy` 的完整输出（或报错原话）更新写入 `tasks/2026-12-10-workbuddy-smoke-test.md`，同时把本单状态改为“已完成”，一并提交并推送到 `origin/main`。

## 豆包执行回填（2026-12-10 15:01）

### 此前安装方式与实际路径

- **此前只装了桌面端，没装过命令行版。** 2026-12-10 11:22–11:30 装的是 WorkBuddy 桌面客户端 5.12.3（Windows x64 用户版），安装包取自官网 workbuddy.cn 首页「立即下载」按钮实际触发的直链：
  `https://download.codebuddy.cn/workbuddy/saas/win32-x64-user/WorkBuddy-win32-x64-user-5.12.3.45538627-ecf7b820.exe`
  下载后做了签名校验，`Get-AuthenticodeSignature` 状态 Valid，签发者 Tencent Technology (Shenzhen) Company Limited / DigiCert。
- 安装命令：`WorkBuddy-win32-x64-user-5.12.3.exe /S /D="E:\Program Files\WorkBuddy"`（NSIS 静默安装、用户级、无需管理员）。
- 程序路径：`E:\Program Files\WorkBuddy`（启动器 `WorkBuddy.exe`，实际版本目录 `versions\5.12.3\WorkBuddy-app.exe`）。
- 数据路径：`C:\Users\Administrator\.workbuddy` 是 Junction，真实目录在 `E:\WorkBuddyData\.workbuddy`；更新缓存 `%LOCALAPPDATA%\@genieworkbuddy-desktop-updater` 同为 Junction，指向 `E:\WorkBuddyData\updater-cache`；工作区为 `E:\WorkBuddyWorkspace`。
- 桌面端内部其实自带一份 CLI（`@genie/agent-cli` 2.181.0，bin 名 `codebuddy`），但只存在于 `versions\5.12.3\resources\app.asar.unpacked\cli`，**没有**接入 PATH，因此此前 `codebuddy` 全局不可用——与冒烟单的排查结论一致。

### 本次补装 / 配置 PATH 详情

- 采用 npm 全局安装：`npm install -g @tencent-ai/codebuddy-code`，装到既有全局前缀 `C:\Users\Administrator\AppData\Roaming\npm`。该目录原本就在用户 PATH 中，**无需新增或修改 PATH**。
- 全程使用系统 node/npm（`D:\CODEX`，node v24.17.0 / npm 11.13.0），未使用豆包沙箱里的临时 node。
- 安装结果：`added 24 packages in 45s`，生成 `codebuddy`、`codebuddy.cmd`、`codebuddy.ps1`、`codebuddy-code*`、`codebuddy-lowmem*`、`codebuddy-acp-server*` 等入口。
- 登录：交互式启动 `codebuddy` → 选「Log in via Chinese Site」→ 浏览器打开 `https://copilot.tencent.com/login?platform=CLI&state=…` 完成授权，终端提示登录成功。未付费、未加 `--dangerously-skip-permissions`、未放开任何权限。
- 首次在 `E:\ai-daily` 启动时会询问是否信任目录，选择的是「Trust folder only (ai-daily)」。

### `where.exe codebuddy` 输出

```text
C:\Users\Administrator\AppData\Roaming\npm\codebuddy
C:\Users\Administrator\AppData\Roaming\npm\codebuddy.cmd
```

### `codebuddy --version` 输出

```text
2.190.0
```

### 冒烟测试结果

**通过。** 在 `E:\ai-daily` 下执行（只读、未加跳过权限参数）：

```powershell
codebuddy -p "列出 ai-daily 仓库 tasks 目录下今天（2026-12-10）的文件名，只列名字，不改任何东西"
```

退出码 0，用时 37.8s，输出：

```text
2026-12-10-推广视频.md
2026-12-10-workbuddy-smoke-test.md
2026-12-10-workbuddy-cli-安装.md
```

完整明细已同步写入 `tasks/2026-12-10-workbuddy-smoke-test.md`。
