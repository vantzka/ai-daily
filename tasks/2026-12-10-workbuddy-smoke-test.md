# 2026-12-10 WorkBuddy CLI（codebuddy）冒烟测试

- 测试时间：2026-12-10 15:01（北京时间）
- 测试结果：**通过**（`codebuddy` 已全局可用、已登录，只读测试正常返回）
- 关联任务单：`tasks/2026-12-10-workbuddy-cli-安装.md`（已完成）
- 说明：12:14 首次测试失败的原因是「本机未安装 CLI」，本次为补装后的复测。

## 1. 版本与路径

- **可执行路径**（`where.exe codebuddy`）：
  ```text
  C:\Users\Administrator\AppData\Roaming\npm\codebuddy
  C:\Users\Administrator\AppData\Roaming\npm\codebuddy.cmd
  ```
- **版本号**（`codebuddy --version`）：
  ```text
  2.190.0
  ```
- **安装方式**：`npm install -g @tencent-ai/codebuddy-code`，全局前缀 `C:\Users\Administrator\AppData\Roaming\npm`（已在用户 PATH 中），系统 node `D:\CODEX`（v24.17.0）+ npm 11.13.0。
- **登录态**：交互式登录（Log in via Chinese Site → `copilot.tencent.com/login?platform=CLI`）已完成，未付费、未放开危险权限。

## 2. 只读小测试（`codebuddy -p ...`）

在 `E:\ai-daily` 下执行，未加 `--dangerously-skip-permissions`：

```powershell
codebuddy -p "列出 ai-daily 仓库 tasks 目录下今天（2026-12-10）的文件名，只列名字，不改任何东西"
```

- **退出码**：0
- **耗时**：37.8s
- **完整输出**：
  ```text
  2026-12-10-推广视频.md
  2026-12-10-workbuddy-smoke-test.md
  2026-12-10-workbuddy-cli-安装.md
  ```

结论：`codebuddy` 命令行可正常调用模型、能读取仓库内容并按要求只输出文件名，未产生任何写入。

## 3. 与 12:14 首次测试的差异

| 项 | 12:14 首次测试 | 15:01 复测 |
| --- | --- | --- |
| `where.exe codebuddy` | `INFO: Could not find files for the given pattern(s).` | 输出两个路径（见上） |
| `codebuddy --version` | 命令不存在 | `2.190.0` |
| `codebuddy -p ...` | 未执行 | 通过，输出 3 个文件名 |
| 原因 | 只装了桌面端，未安装 CLI | 已全局安装 npm 包并完成登录 |

## 4. 环境备注

- 桌面端：WorkBuddy 5.12.3，装在 `E:\Program Files\WorkBuddy`；数据目录 `C:\Users\Administrator\.workbuddy` 为 Junction → `E:\WorkBuddyData\.workbuddy`。
- CLI 与桌面端是两套独立安装，桌面端升级不影响 npm 全局的 `codebuddy`。
