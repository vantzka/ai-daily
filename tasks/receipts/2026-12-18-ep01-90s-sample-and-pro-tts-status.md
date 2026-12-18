# 任务回执：《天凉好个秋》第 1 集 90 秒样片剪辑合成完成（0 元）+ 豆包/MiniMax 专业配音样本待密钥卡点

- **类型**：卡点
- **任务名**：第 1 集 90 秒样片剪辑合成 + 豆包与 MiniMax 同句专业级配音样本各一条
- **结果（状态）**：部分完成 / 已阻塞（90 秒样片与无声母版已 0 元本地剪辑合成完成；豆包 Seed-TTS 与 MiniMax Speech HD 同句专业配音脚本已就绪并通过 `--dry-run`，因 E 盘尚缺两家语音 API 密钥暂未发起调用，严守不拿低质免费 TTS 冒充红线）
- **本轮费用消耗**：**¥0.00**（全本地 `ffmpeg` 剪辑与音频合成）
- **是否触发人工拍板红线**：否（仅需用户提供两套语音 API 密钥至 E 盘仓库外即可 5 秒跑完两条不到 ¥0.08 的专业样本）

---

## 一、90 秒样片剪辑合成（已完成，已目视核验片头/片尾卡）

- **带氛围音样片（可直接播放观片）**：`E:\tianliang-assets\ep01\ep01_sample_90s.mp4`
  - 规格：`1280×720`、`24 fps`、H.264 CRF 17 + 192 kbps 48kHz 立体声 AAC、精确时长 **89.04 秒**、大小 **30.94 MB**。
  - 剪辑编排：暖宣纸水墨片头卡（4.6 s，《天凉好个秋 · 第一集 · 下下签》）→ 全 13 镜电影级节奏慢放（1.10×–1.48×）与 0.4 s 柔和叠化转场 → 宣纸签文落款卡（9.4 s，「千帆过尽身是客 · 半溪烟雨不留人」）；配 0 元本地合成的轻柔五声调式古琴泛音与秋风氛围铺底。
- **纯净无声画面母版（供后续叠专业配音与精混音）**：`E:\tianliang-assets\ep01\ep01_sample_90s_silent_master.mp4`（89.04 秒，28.87 MB）

---

## 二、豆包与 MiniMax 同句专业配音样本（脚本已就绪，卡点缺密钥）

- **脱敏对比脚本**：`E:\ai-daily\scripts\pro_tts_ab_audition.py`（已 `--dry-run` 校验通过，失败不自动重试，绝不含真实 Key）
- **同句试听台词（59 字）**：
  > 「这支磨圆了棱角的红木签，我攒了二十年。那年半溪镇的秋风还没凉透，母亲在灶房里蒸着供糕，我却把一支下下签，别在了袖口里。」
- **预估同句样本费用**：豆包 Seed-TTS 约 **¥0.03** + MiniMax Speech HD 约 **¥0.04**（两段合计约 **¥0.07**）。
- **卡点说明（需用户放密钥至 E 盘仓库外）**：
  - 当前 E 盘仅有方舟通用 Key（`E:\Seedream5.5 API KEY.txt`），缺少：
    1. **豆包语音合成**：火山引擎语音控制台的 `AppID` 与 `Access Token`（可存 `E:\DoubaoTTS.txt`）；
    2. **MiniMax Speech HD**：MiniMax 开放平台（<https://platform.minimaxi.com>）的 `API Key`（可存 `E:\MiniMax API KEY.txt`）。
  - 密钥放好告知一声，我 5 秒内即可跑出两条专业级同句样本供您盲听对比，选定后直接合成整集配音并混入 90 秒样片！

---

- **文件路径**：
  - 90 秒样片（含氛围音）：`E:\tianliang-assets\ep01\ep01_sample_90s.mp4`
  - 90 秒无声母版：`E:\tianliang-assets\ep01\ep01_sample_90s_silent_master.mp4`
  - 专业配音 A/B 脚本：`E:\ai-daily\scripts\pro_tts_ab_audition.py`
  - 本回执：`E:\ai-daily\tasks\receipts\2026-12-18-ep01-90s-sample-and-pro-tts-status.md`
- **未完成项**：
  - `E:\tianliang-assets\ep01\voice_pro_ab\ab_01_doubao_seed_tts.mp3`（待放豆包语音 `AppID + Token`）
  - `E:\tianliang-assets\ep01\voice_pro_ab\ab_02_minimax_speech_hd.mp3`（待放 MiniMax `API Key`）
