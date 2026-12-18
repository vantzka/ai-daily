# 接单回执与状态对齐：价格更正确认 + Seedream API 脱敏脚本骨架交付

- **类型**：回执
- **任务名**：接收 Muse 定价更正与可灵排除结论，并交付 Seedream API 调用脚本骨架（不花钱、不填真实 Key）
- **结果（状态）**：已接单（先回执推送，随后立即交付脚本骨架并零费用自检）
- **任务卡确认**：
  - **任务名**：Seedream 定价更正落盘 + Seedream API 脱敏调用脚本骨架编写与本地 dry-run 验证
  - **预计完成时间**：约 5 分钟
  - **执行范围**：
    - 更新定价基线记录（`5.0-flash` ¥0.12/张、`5.5` ≤2.61M 输出 ¥0.13/张 + 输入图 ¥0.05/张、`5.0-pro` ¥0.30/张、`4.0` ¥0.20/张，移除 `5.0-lite` 0.22 档，正式排除可灵 API）；
    - 新增脱敏脚本骨架 `E:\ai-daily\scripts\seedream_client.py`（仅读环境变量 `ARK_API_KEY`、支持文生图/图生图、失败绝不自动重试、逐张记录成本日志、绝不内置真实 Key、绝不发起付费调用）；
    - 同步既有并行项状态：ComfyUI 4070 实测已于 14:30 提前完成（见 `2026-12-18-comfyui-e-drive-benchmark.md`）；另说明本会话后续已于 15:14–15:29 按用户拍板完成阿满 v3 全套及红木签 v3 交付（见 `2026-12-18-aman-v3-pack-and-redwood-lot-v3.md`）。
- **是否触发人工拍板红线**：否（纯脚本编写与本地 dry-run，0 元成本）
- **文件路径**：
  - 本接单回执：`E:\ai-daily\tasks\receipts\2026-12-18-muse-seedream-skeleton-accepted.md`
  - 既有 ComfyUI 实测回执：`E:\ai-daily\tasks\receipts\2026-12-18-comfyui-e-drive-benchmark.md`
- **未完成项**：
  - `E:\ai-daily\scripts\seedream_client.py` 编写与 `--dry-run` 验证
  - `E:\ai-daily\tasks\receipts\2026-12-18-muse-seedream-skeleton-done.md` 完成回执推送
