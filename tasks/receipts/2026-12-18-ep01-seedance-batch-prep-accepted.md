# 接单回执：第 1 集剩余 12 镜 Seedance 批量任务清单与 dry-run 脚本准备（0 元）

- **类型**：回执
- **任务名**：编制第 1 集剩余 12 镜 Seedance 批量 manifest（JSON + MD）与脱敏批量脚本，并仅执行 `--dry-run` 校验（0 元，严禁调用任何付费接口）
- **结果（状态）**：已接单（确认 SDXL IP-Adapter 本地锁图路线关闭且保留权重不删；先推接单回执，随后执行文件实测、manifest 编制与 dry-run 校验）
- **任务卡确认**：
  - **任务名**：第 1 集剩余 12 镜 Seedance 批量 manifest 与 dry-run 脚本准备
  - **预计完成时间**：约 5 分钟
  - **执行范围**：
    - 实测核验 `E:\tianliang-assets\ep01\ep01_shot01~05,07~13_kf.png` 共 12 个文件存在性与分辨率（缺失即报卡点）；
    - 生成 `E:\tianliang-assets\ep01\ep01_seedance_batch_manifest.json` 与 `ep01_seedance_batch_manifest.md`（逐镜固化运镜/动作/三锚点与镜 5 后无红布条约束、混用建议及一键切换全 Flash/全标准；5 秒按镜 6 实测 108,900 tokens 推算，镜 10/11 的 4 秒 Token 明确标「未实测」不估数冒充）；
    - 编写脱敏脚本 `E:\ai-daily\scripts\seedance_batch_runner.py` 并仅运行 `--dry-run` 校验，**严禁发起任何真实 Seedance 或付费 API 调用**。
- **是否触发人工拍板红线**：否（0 元前置准备；真跑视频需等用户看完镜 6 对比片与配音样本并由 Muse 下令开跑）
- **文件路径**：
  - 本接单回执：`E:\ai-daily\tasks\receipts\2026-12-18-ep01-seedance-batch-prep-accepted.md`
  - 预计产出：`E:\tianliang-assets\ep01\ep01_seedance_batch_manifest.json`、`ep01_seedance_batch_manifest.md`、`E:\ai-daily\scripts\seedance_batch_runner.py`、`E:\ai-daily\tasks\receipts\2026-12-18-ep01-seedance-batch-prep-done.md`
- **未完成项**：
  - 实测 12 镜文件、生成 manifest、编写脚本并完成 `--dry-run` 校验后推送结果回执
