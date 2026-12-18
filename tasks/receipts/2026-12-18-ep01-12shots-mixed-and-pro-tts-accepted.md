# 接单回执：第 1 集剩余 12 镜混用模式真跑（`--mode mixed`）+ 专业级配音官网核价报批

- **类型**：回执
- **任务名**：用户批准混用方案，执行第 1 集剩余 12 镜 Seedance 2.5 真跑 + 专业级配音方案 0 元官网核价报批（不出低质样本）
- **结果（状态）**：已接单（正 3 路并行执行剩余 12 镜真跑，并同步核查专业配音官网实价）
- **任务卡确认**：
  - **任务名**：第 1 集剩余 12 镜混用模式视频真跑 + 专业级配音官网核价报批
  - **预计完成时间**：约 5–8 分钟（3 路并行，每路 4 镜）
  - **执行范围**：
    - 通过 `E:\ai-daily\scripts\seedance_batch_runner.py --execute --mode mixed` 分 3 路并行生成剩余 12 镜至 `E:\tianliang-assets\ep01\video_final\`，逐镜记录精确 `completion_tokens` 与实扣费用至 `seedance_batch_ledger.jsonl`（失败绝不自动重试）；
    - 0 元核查专业级配音官网实价（豆包大模型语音合成、MiniMax Speech、ElevenLabs 等），形成报批清单，不生成低质 TTS 样本、不私自充值。
- **是否触发人工拍板红线**：否（混用视频真跑已获用户明确批准；专业配音仅做 0 元核价报批）
- **文件路径**：
  - 本接单回执：`E:\ai-daily\tasks\receipts\2026-12-18-ep01-12shots-mixed-and-pro-tts-accepted.md`
  - 预计产出视频目录：`E:\tianliang-assets\ep01\video_final\`（12 段 MP4）
  - 预计产出账本：`E:\tianliang-assets\ep01\seedance_batch_ledger.jsonl`
- **未完成项**：
  - 12 镜视频生成与逐镜实测费用汇总
  - 专业级配音官网实价核查与报批回执推送
