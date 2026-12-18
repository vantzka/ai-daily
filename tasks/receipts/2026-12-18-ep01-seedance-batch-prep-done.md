# 任务回执：第 1 集剩余 12 镜 Seedance 批量 Manifest 与 dry-run 校验完成（0 元）

- **类型**：回执
- **任务名**：第 1 集剩余 12 镜 Seedance 批量任务清单（JSON + MD）与脱敏批量脚本 `--dry-run` 校验
- **结果（状态）**：已完成（0 元成本，0 网络请求，未调用 Seedance 或任何付费接口；本地 IP-Adapter 权重保留未删；全部 12 镜关键帧文件实测完好，等用户看完镜 6 对比片与 4 条配音拍板并由 Muse 下令后随时开跑）
- **是否触发人工拍板红线**：是（本前置准备本身 0 元；真跑批量视频涉及「花钱」，严格等待用户拍板与 Muse 下令）

---

## 一、交付清单与关键帧实测核验

1. **批量任务清单 Manifest（JSON + MD 双版）**：
   - JSON：`E:\tianliang-assets\ep01\ep01_seedance_batch_manifest.json`
   - Markdown：`E:\tianliang-assets\ep01\ep01_seedance_batch_manifest.md`
   - 覆盖范围：第 1 集剩余 12 镜（`shot01`–`shot05`、`shot07`–`shot13`，跳过已双跑完的 `shot06`）。
   - 实测核验：全部 12 张关键帧文件均存在且像素尺寸均为 **`2816×1584`**（`missing_files: []`）。
   - 锚点与红布条约束已逐镜写死：右衽斜襟 `/`、角色左耳前单缕垂发、角色左袖暗红木签；镜 1 成年旧签无红布、镜 4 尚未抽签无签、镜 5 扯扔红布条、**镜 7/8/11/12/13 严格无红布条**。
2. **脱敏批量执行脚本**：
   - 路径：`E:\ai-daily\scripts\seedance_batch_runner.py`
   - 特性：默认 `--dry-run` 零网络调用；必须显式 `--execute` + 环境变量 `ARK_API_KEY` 才允许真跑；支持 `--mode mixed | all-flash | all-std` 一键切换；严格单次提交、失败绝不自动重试；自动追加逐镜真实 `usage.completion_tokens` 与实扣费用至 `E:\tianliang-assets\ep01\seedance_batch_ledger.jsonl`。

---

## 二、`--dry-run` 实测校验摘要（`network_calls: 0`，0 元）

> 计费基准：5 秒 720p 按镜 6 实测 `108,900 tokens / 5s` 精确推算（Flash `¥5.0094/条`、标准版 `¥7.6230/条`）；**镜 10 与镜 11（4 秒 720p）实际 Token 用量尚未实测，脚本与清单均明标 `UNMEASURED_4S`，绝不估数冒充**。当前 200 元轻量包尚余约 **¥187.37**。

| 一键切换模式 | 镜数分配（剩余 12 镜） | 已实测 5 秒 10 镜精确合计 | 2 镜 4 秒（镜 10、镜 11） | 缺失文件 |
| :--- | :--- | :---: | :--- | :---: |
| **`--mode mixed`（推荐混用）** | 5 标准（镜 2/4/5/8/9）+ 7 Flash（镜 1/3/7/10/11/12/13） | **¥63.1620** | **未实测（`UNMEASURED_4S`，Flash）** | `[]`（0 缺失） |
| **`--mode all-flash`（全 Flash）** | 12 镜全 Flash（`doubao-seedance-2-5-flash-261115`） | **¥50.0940** | **未实测（`UNMEASURED_4S`，Flash）** | `[]`（0 缺失） |
| **`--mode all-std`（全标准版）** | 12 镜全标准（`doubao-seedance-2-5-260628`） | **¥76.2300** | **未实测（`UNMEASURED_4S`，标准）** | `[]`（0 缺失） |

---

- **文件路径**：
  - `E:\tianliang-assets\ep01\ep01_seedance_batch_manifest.json`
  - `E:\tianliang-assets\ep01\ep01_seedance_batch_manifest.md`
  - `E:\ai-daily\scripts\seedance_batch_runner.py`
  - 本完成回执：`E:\ai-daily\tasks\receipts\2026-12-18-ep01-seedance-batch-prep-done.md`
- **未完成项**：等待用户看完镜 6 对比视频与 4 条配音样本拍板版本/配音，并由 Muse 下令后执行 `--execute`。
