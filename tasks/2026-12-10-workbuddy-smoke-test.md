# 2026-12-10 WorkBuddy CLI（codebuddy）冒烟测试

- 测试时间：2026-12-10 12:14（北京时间）
- 测试结果：**未跑通（本机未找到 `codebuddy` CLI 可执行文件）**

## 1. 版本检查（`codebuddy --version`）

- **版本号**：未获取到（命令不存在）
- **直接运行报错原话**：
  ```text
  codebuddy : The term 'codebuddy' is not recognized as the name of a cmdlet, function, script file, or operable program.
   Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
  ```
- **`where.exe codebuddy` 报错原话**：
  ```text
  INFO: Could not find files for the given pattern(s).
  ```

## 2. 全局目录与安装路径排查（只读）

已逐项排查以下位置，均未找到 `codebuddy` / `codebuddy.cmd` / `codebuddy.exe`：
1. **npm 全局目录**：`npm prefix -g` 为 `C:\Users\Administrator\AppData\Roaming\npm`；`npm list -g --depth=0` 显示为空（`node_modules` 下仅见 `@anthropic-ai`，无 `codebuddy.cmd` 或 `@tencent-ai/codebuddy-code`）。
2. **本机 Node 目录与 PATH**：已核对用户级与系统级 `PATH` 及 `D:\CODEX\`（Node v24.17.0），均无 `codebuddy`。
3. **npx 缓存**：`C:\Users\Administrator\AppData\Local\npm-cache\_npx` 中无 `codebuddy`。
4. **WorkBuddy 桌面端与数据目录**：
   - `E:\Program Files\WorkBuddy\` 下有桌面端 `WorkBuddy.exe`，`versions\` 中未找到 `codebuddy` CLI。
   - `C:\Users\Administrator\.workbuddy\` 下已查 `binaries\node\versions\22.23.4-6`（仅有 `slidep`、`designkit`）、`cli-env`（仅有 `wecom-cli.sh`）、`external-packages`（仅有 `workbuddy-pdf.exe`），均无 `codebuddy` CLI。

## 3. 只读小测试（`codebuddy -p ...`）

- **状态**：未执行（因 `codebuddy` 可执行文件在本机不存在）。
- **原因推测**：本机目前可确认已安装桌面版 WorkBuddy（`E:\Program Files\WorkBuddy\WorkBuddy.exe`），但命令行版 `codebuddy` 尚未安装到当前全局 npm 目录或不在常规路径中（或安装在其他未加入 `PATH` 的自定义目录）。需先确认豆包安装 `codebuddy` 时的实际安装路径或是否成功执行了全局安装，再重跑本冒烟测试。
