# 任务回执：定价更正落盘 + Seedream API 脱敏脚本骨架交付（0 元自检通过）

- **类型**：回执
- **任务名**：Muse 续派收口（官方定价更正 + ComfyUI 实测状态确认 + Seedream API 脱敏脚本骨架交付）
- **结果（状态）**：已完成（0 元成本，未充值、未填真实 Key、未发起付费网络请求）
- **是否触发人工拍板红线**：否

---

## 一、三项要求完成情况

1. **官方定价更正与可灵排除（已落盘）**：
   - 已在 `E:\ai-daily\tasks\receipts\2026-12-18-seedream-kling-api-pricing.md` 顶部补充 2026-12-18 官方定价核对更正：
     - `Seedream-5.0-flash`：**0.12 元/张**
     - `Seedream-5.5`：输出 **0.13 元/张**（≤2.61M 像素；输入参考图 **0.05 元/张**）
     - `Seedream-5.0-pro`：**0.30 元/张**
     - `Seedream-4.0`：**0.20 元/张**
     - 移除 `5.0-lite` 0.22 档；**可灵 API（起步约 ¥1,500 > ¥300 封顶）正式排除**。
2. **ComfyUI 4070 实测（已提前完成）**：
   - 已于 14:30 提前交付回执：`E:\ai-daily\tasks\receipts\2026-12-18-comfyui-e-drive-benchmark.md`（1024×1024 SDXL 热缓存 6.84–7.13 s/张）。
3. **Seedream API 脱敏调用脚本骨架（已交付并零费用自检通过）**：
   - 脚本路径：`E:\ai-daily\scripts\seedream_client.py`（纯 Python 标准库，无外部依赖）
   - 核心特性：
     - 仅从环境变量 `ARK_API_KEY` 读取密钥，代码内**绝不含真实 Key**；
     - 同时支持 **文生图（`txt2img`）** 与 **图生图/多图参考（`img2img`，`--ref` 可多次传参）**；
     - **失败绝不自动重试**（单次请求，异常即停并记失败日志，避免重复扣费）；
     - 内置 2026-12-18 核定单价表，**逐张追加记录成本至 JSONL 账本**，内置 **¥300 默认资产预算封顶拦截**；
     - 已通过 `--dry-run` 零费用本地自检（`5.0-flash` 文生图预估 ¥0.12，`5.5` 1536×1536 单图参考预估 ¥0.18，0 网络请求、0 费用）。
4. **时间线状态对齐说明**：
   - 注：本消息显示时间为 `14:15`，而在 `15:14–15:29` 期间用户已直接提供本地 Key 并拍板用 Seedream 5.5 完成了阿满 v3 全套（母卡/表情九宫格/动作表）与红木签新旧两版 v3 交付（详见 `E:\ai-daily\tasks\receipts\2026-12-18-aman-v3-pack-and-redwood-lot-v3.md`），因此原 15:56 免费配额重复定时已取消。后续若继续批量调用，可直接复用本脚本骨架并开启账本与 300 元封顶保护。

---

- **文件路径**：
  - `E:\ai-daily\scripts\seedream_client.py`
  - `E:\ai-daily\tasks\receipts\2026-12-18-seedream-kling-api-pricing.md`（已补充官方定价更正）
  - `E:\ai-daily\tasks\receipts\2026-12-18-muse-seedream-skeleton-accepted.md`
  - `E:\ai-daily\tasks\receipts\2026-12-18-muse-seedream-skeleton-done.md`
- **未完成项**：无
