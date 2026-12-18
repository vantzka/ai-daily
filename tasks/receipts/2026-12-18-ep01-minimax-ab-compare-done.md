# 任务回执：MiniMax (`speech-2.6-hd`) 同句配音 AB 对比样本（5 条全齐）

- **类型**：回执
- **任务名**：MiniMax 已充 10 元，续跑第 1 集 5 条同句配音对比样本（与豆包语音合成 2.0 做 AB 对比）
- **结果（状态）**：已完成
- **文件路径**：
  - **MiniMax 对比样本目录**：`E:\tianliang-assets\ep01\voice_pro\minimax_ab_compare\`
  - 成年旁白（抒情男声）：`E:\tianliang-assets\ep01\voice_pro\minimax_ab_compare\mm_01_narrator_lyrical.mp3`（14.00s / 226,356 B）
  - 阿满童声 A（聪明男童）：`E:\tianliang-assets\ep01\voice_pro\minimax_ab_compare\mm_02_aman_clever_boy.mp3`（7.04s / 115,188 B）
  - 阿满童声 B（可爱男童）：`E:\tianliang-assets\ep01\voice_pro\minimax_ab_compare\mm_03_aman_cute_boy.mp3`（8.74s / 142,260 B）
  - 石头童声（率真弟弟）：`E:\tianliang-assets\ep01\voice_pro\minimax_ab_compare\mm_04_shitou_straightforward_boy.mp3`（6.40s / 104,820 B）
  - 母亲温柔（热心大婶）：`E:\tianliang-assets\ep01\voice_pro\minimax_ab_compare\mm_05_mother_kind_auntie.mp3`（6.80s / 111,156 B）
- **未完成项**：无

## MiniMax (`speech-2.6-hd`) vs 豆包 2.0 同句 AB 对比明细

全部 5/5 一次成功（无重试），实测官方返回消耗字符数 `total_usage_characters = 330`（MiniMax 中文 1 汉字按 2 字符计费）：

| 角色组 | MiniMax 音色 (`speech-2.6-hd`) | 时长 / 消耗字符 | MiniMax 样本路径 | 豆包 2.0 同句对照路径 |
| :--- | :--- | :---: | :--- | :--- |
| **成年旁白** | 抒情男声 (`Chinese (Mandarin)_Lyrical_Voice`) | 14.00s / 112 chars | `E:\tianliang-assets\ep01\voice_pro\minimax_ab_compare\mm_01_narrator_lyrical.mp3` | `E:\tianliang-assets\ep01\voice_pro\doubao2_01_ruyayichen_sample.mp3` |
| **阿满童声 A** | 聪明男童 (`clever_boy`, `angry`) | 7.04s / 53 chars | `E:\tianliang-assets\ep01\voice_pro\minimax_ab_compare\mm_02_aman_clever_boy.mp3` | `E:\tianliang-assets\ep01\voice_pro\tiancaitongsheng_natural\aman_tiancai_v2_urgent_stubborn.mp3` |
| **阿满童声 B** | 可爱男童 (`cute_boy`, `angry`) | 8.74s / 53 chars | `E:\tianliang-assets\ep01\voice_pro\minimax_ab_compare\mm_03_aman_cute_boy.mp3` | `E:\tianliang-assets\ep01\voice_pro\tiancaitongsheng_natural\aman_tiancai_v2_urgent_stubborn.mp3` |
| **石头童声** | 率真弟弟 (`Chinese (Mandarin)_Straightforward_Boy`) | 6.40s / 55 chars | `E:\tianliang-assets\ep01\voice_pro\minimax_ab_compare\mm_04_shitou_straightforward_boy.mp3` | `E:\tianliang-assets\ep01\voice_pro\shitou_natural_audition\shitou_S1_kuailexiaodong.mp3` |
| **母亲温柔** | 热心大婶 (`Chinese (Mandarin)_Kind-hearted_Antie`) | 6.80s / 57 chars | `E:\tianliang-assets\ep01\voice_pro\minimax_ab_compare\mm_05_mother_kind_auntie.mp3` | `E:\tianliang-assets\ep01\voice_pro\ep01_all_cast_samples\02_mother_shot02_zaofang_gentle.mp3` |

## 费用核计

- **官方实测用量**：`330 usage_characters`（`speech-2.6-hd`，MP3 32kHz 128kbps）。
- **费用说明**：按 MiniMax 开放平台 `speech-2.6-hd` 约 ¥3.5/万字符折算本次仅约 **¥0.12**（实扣以 MiniMax 控制台账单为准，10 元充值余额仍剩约 ¥9.88）。
- **待拍板**：请逐组同句 AB 试听，确定每个角色选 MiniMax 还是豆包 2.0（也可混用，如旁白/母亲用 MiniMax、童声用豆包或反之）。
