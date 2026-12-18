# 任务回执：F留少年段定档 + 天才童声 2.0 语气语调自然化重出（4 档）

- **类型**：回执
- **任务名**：记录 blind_F 留作少年段音色，并对第一版「天才童声 2.0」调语气语调自然化重出 4 档样本
- **结果（状态）**：已完成
- **文件路径**：
  - **少年段保留音色（已定档留存）**：`blind_F` = `zh_male_kailangdidi_uranus_bigtts`（开朗弟弟 2.0），参考样本 `E:\tianliang-assets\ep01\voice_pro\blind_child_v2\blind_F.mp3`
  - **天才童声自然化输出目录**：`E:\tianliang-assets\ep01\voice_pro\tiancaitongsheng_natural\`
  - V1 松弛日常口语版：`E:\tianliang-assets\ep01\voice_pro\tiancaitongsheng_natural\aman_tiancai_v1_casual_natural.mp3`（6.17s / 49,389 bytes）
  - V2 急切护食倔强版：`E:\tianliang-assets\ep01\voice_pro\tiancaitongsheng_natural\aman_tiancai_v2_urgent_stubborn.mp3`（6.86s / 54,957 bytes）
  - V3 轻声嘟囔心虚版：`E:\tianliang-assets\ep01\voice_pro\tiancaitongsheng_natural\aman_tiancai_v3_whisper_mumble.mp3`（7.85s / 62,829 bytes）
  - V4 第一版原台词自然化重配版：`E:\tianliang-assets\ep01\voice_pro\tiancaitongsheng_natural\aman_tiancai_v4_origline_natural.mp3`（7.37s / 58,989 bytes）
- **未完成项**：无

## 调优明细与费用核计

本次使用豆包语音合成 2.0（`seed-tts-2.0`）的 `additions.context_texts` 自然语言语气指令 + 语速微调（`speech_rate`）+ 口语标点去朗诵化，音色锁定 `zh_male_tiancaitongsheng_uranus_bigtts`（天才童声 2.0），4 条全部一次成功（无重试）：

| 档位 | 语速 (`speech_rate`) | 语气指令方向 (`context_texts`) | 台词（字数） | 时长 / 体积 | 估算费用 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **V1 松弛日常口语** | `-5` | 7岁乡下小男孩随口跟小伙伴说话，自然松弛，去朗诵腔/播音腔 | 哎，你别抢啊，这供糕是我先拿的，再抢我可不客气了。（25字） | 6.17s / 49,389 bytes | ¥0.0125 |
| **V2 急切护食倔强** | `0` | 6-7岁男孩护食着急又倔强，带气呼呼停顿和生活感 | 哎呀你别抢！这是我先拿的供糕，再抢……再抢我拿签敲你了啊！（29字） | 6.86s / 54,957 bytes | ¥0.0145 |
| **V3 轻声嘟囔心虚** | `-10` | 心里有点虚、压低声音小声嘟囔，尾音轻轻落下 | 我又不是故意偷拿的……就咬一小口，娘应该不会发现吧。（26字） | 7.85s / 62,829 bytes | ¥0.013 |
| **V4 原台词自然化重配** | `-4` | 真实小男孩日常拌嘴，松弛接地气，去夸张起伏与配音腔（方便与第一版直接AB对比） | 别抢，这是我先拿的供糕，再抢我就拿这根下下签敲你脑袋啦。（28字） | 7.37s / 58,989 bytes | ¥0.014 |

- **本次合计**：共 108 字，按标准价 ¥5/万字估算约 **¥0.054**（约 ¥0.05；如在试用额度内实扣 ¥0）。
- **音色档案记录**：
  - 少年段保留：`zh_male_kailangdidi_uranus_bigtts`（`blind_F`，开朗弟弟 2.0）
  - 幼年阿满调优候选：`zh_male_tiancaitongsheng_uranus_bigtts`（天才童声 2.0 + `context_texts` 自然化指令）
