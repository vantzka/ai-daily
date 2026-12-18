# 卡点回执：豆包 TTS API Key 已连通，但语音合成 2.0/1.0 资源尚未在控制台授权开通（0 扣费）

- **类型**：卡点
- **任务名**：使用 `E:\DoubaoTTS.txt.txt` 调用豆包大模型语音合成出专业配音样本并合成 v3 有声样片
- **结果（状态）**：已阻塞（Key 鉴权已通过，但 `seed-tts-2.0` 与 `seed-tts-1.0` 均返回 HTTP 403 `45000030 requested resource not granted`，本轮 0 扣费，等待用户在火山语音控制台勾选开通后即刻续跑）
- **沟通内容 / 卡点说明**：
  - 已读取本机文件 `E:\DoubaoTTS.txt.txt`（严格脱敏，未写入任何密钥），实测连通 `https://openspeech.bytedance.com/api/v3/tts/unidirectional`：
    1. `X-Api-Resource-Id: seed-tts-2.0` → HTTP 403 `45000030: [resource_id=volc.seedtts.default] requested resource not granted`
    2. `X-Api-Resource-Id: seed-tts-1.0` → HTTP 403 `45000030: [resource_id=volc.service_type.10029] requested resource not granted`
  - **一步解除方式（不索要账号/验证码）**：
    - 请登录火山引擎豆包语音控制台：<https://console.volcengine.com/speech/app>（或大模型语音合成页 <https://console.volcengine.com/speech/service/8>），在该 API Key 所属应用下勾选开通 **「豆包语音合成模型 2.0（`seed-tts-2.0`）」**（通常含新客体验额度，按量仅 ¥5/万字符）。
    - 开通后回复「已开通」，30 秒内即可生成专业配音样本并直接混入 `ep01_sample_v3_all_std_voiced.mp4`！
- **是否触发人工拍板红线**：否（仅需用户在控制台勾选开通服务）
- **文件路径**：
  - 待混音无声母版：`E:\tianliang-assets\ep01\ep01_sample_v3_all_std_silent_master.mp4`（67.17 s）
  - 本卡点回执：`E:\ai-daily\tasks\receipts\2026-12-18-doubao-tts-resource-not-granted.md`
- **未完成项**：
  - `E:\tianliang-assets\ep01\voice_pro\doubao_seed_tts2_narrator_sample.mp3`（待开通后立即生成）
  - `E:\tianliang-assets\ep01\ep01_sample_v3_all_std_voiced.mp4`（待配音生成后立即精混合成）
