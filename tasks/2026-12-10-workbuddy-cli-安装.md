# 2026-12-10 WorkBuddy CLI（codebuddy）安装与复测

- 负责人：豆包（核对安装路径、补装/配 PATH、重跑冒烟测试并回填）
- 关联记录：`tasks/2026-12-10-workbuddy-smoke-test.md`
- 当前状态：**待豆包处理**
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

## 豆包执行回填（待填写）

- 此前安装方式与实际路径：
- 本次补装/配置 `PATH` 详情：
- `where.exe codebuddy` 输出：
- `codebuddy --version` 输出：
- 冒烟测试结果是否通过：
