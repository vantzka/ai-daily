# 核查回执：Antigravity 生图配额计算规则、重置周期与 Pro 权益对比

- **类型**：回执
- **任务名**：核查 Antigravity 生图配额规则（每日上限/按账号或模型/重置周期/Pro 至 2027-01-08 权益与免费版区别）
- **结果（状态）**：已完成（全部基于 Google Antigravity 官方文档原文与本机实测日志核实，无猜测）
- **权威信源**：
  - 官方 Plans 文档：`https://antigravity.google/docs/plans.md`
  - 官方 Models 文档：`https://antigravity.google/docs/models.md`
  - 官方 FAQ 文档：`https://antigravity.google/docs/faq.md`
  - 本机实测 429 日志证据：`2026-12-18 12:59:32` 返回 `RESOURCE_EXHAUSTED (code 429): You have exhausted your capacity on this model. Your quota will reset after 2h54m18s.`

## 一、核心问题逐项核实结论

### 1. 生图配额怎么算？每日上限多少张？
- **底层生图模型**：官方 `models.md` 明确内置生图工具固定调用 **`Nano Banana 2`**（不支持用户切换其他内置生图模型）。
- **官方是否公布“每日固定张数”**：**未公布固定张数**。官方 `plans.md` 明确写明：限额取决于**系统可用算力容量（available capacity）**与**单次任务实际工作量（amount of work done）**，且官方保留随时动态调整限额的权利，没有写死的“每日 N 张”。
- **本机今日实测数据**：今天从 `10:53` 开始首次生图，在单个 5 小时窗口内连续成功出图约 **9–10 张**（含重绘）后，于 `12:59` 触发 429；`15:56` 窗口重置后已恢复并一次成功出图 2 张。

### 2. 按账号还是按模型？
- **双重维度（绑定个人账号 + 账号内按模型/模型池计额）**：
  - **账号维度**：权益与限额绑定个人 Google Account，不支持跨账号共享或合并，且刷新倒计时按个人使用起点独立计时（非统一零点重置）。
  - **模型维度**：本次 429 原文明确标注 `on this model`（针对当前生图模型 `Nano Banana 2`）。生图模型额度耗尽触发 429 时，不影响主对话推理模型（如 `Gemini 4 Neon`）继续运行；官方 `plans.md` 亦说明可在 **Settings > Models** 查看各模型配额消耗（其中前沿 Gemini 推理模型共享 Gemini quota 池）。

### 3. 重置周期是什么？
- **Paid Google AI Pro（含符合条件的旗舰设备附赠 Pro）**：**双层机制 = 每 5 小时滚动刷新 + 每周总上限（Weekly Cap）**。
  - 未触及周总上限前，每 **5 小时**刷新一次；今日实测 `10:53` 首次出图 -> `12:59` 耗尽（已用 `2h06m`）-> 提示剩余 `2h54m18s` -> 合计正好 **5 小时整**（`15:54` 重置，`15:56` 实测恢复），与官方文档 100% 吻合。
  - 若高频连续打满多个 5 小时窗口触及每周总上限，5 小时刷新会暂停，需等待周上限滚动重置。
- **Free / Google AI Plus**：**仅每周刷新一次（refreshed weekly）**，无 5 小时短期刷新。

### 4. Pro 权益（有效期内至 2027-01-08）与免费版有何区别？
依据官方 `plans.md` 与 `models.md` 对照如下：

| 对比项 | Free / Google AI Plus（免费版） | Paid Google AI Pro（付费/设备附赠 Pro） |
| --- | --- | --- |
| **刷新周期** | 仅**每周刷新一次**（无 5 小时刷新） | **每 5 小时刷新一次**，直至触及每周总上限 |
| **配额容量** | 基础周配额 | 更高单周期配额 + 更高每周总上限 |
| **可用推理模型** | 仅 `Gemini 4 Hydrogen` | `Gemini 4 Neon`、`Gemini 4 Carbon`、`Gemini 4 Hydrogen`、`Orchestrator`，以及付费非试用档第三方模型（如 Claude Sonnet/Opus 5.5） |
| **超额积分开关（AI Credits）** | 不支持 | 支持在 **Settings > Models** 开启/关闭 `Enable AI credit overages`（关闭时绝不自动扣费，只等刷新） |

- **重要区分（关于 Pro Trial）**：官方 `plans.md` 注明，标准免费/促销 **Google AI Pro Trial** 的配额和可用模型（默认仅 `Gemini 4 Hydrogen`）低于正式 Paid Pro；但本机实测今日同时具备 **可用 `Gemini 4 Neon` + 5 小时滚动刷新** 两项特征，符合 **Paid Google AI Pro（或旗舰设备附赠 Pro）** 档位表现。
- **如何查看当前实时余量**：打开 Antigravity 桌面端 **Settings > Models** 即可查看各模型当前剩余额度与精确重置倒计时（如不愿产生任何超额扣费，保持 `Enable AI credit overages` 为关闭即可）。

- **文件路径**：
  - `E:\ai-daily\tasks\receipts\2026-12-18-image-quota-pro-audit.md`
- **未完成项**：无
