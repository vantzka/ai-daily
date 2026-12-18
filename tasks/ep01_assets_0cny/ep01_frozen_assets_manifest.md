# 《天凉好个秋》EP01 0 元资产冻结总清单（Frozen Assets Manifest v1.1 · E 盘逐项实核版）

- **更新时间**：2026-12-19 03:40 +08:00｜**操作消耗**：**¥0**
- **实核结论**：全清单 **23/23 项本机文件已通过脚本逐项实核真实存在、零缺失**；已修正场景 05（S43）首帧精确文件名（须用去字版 `ep01_S43_kf_clean_720p.jpg`，严禁误用未去字原图 `ep01_S43_kf.png`），并补齐石头、父亲豆包参考音频归档。

---

## 一、6 大场景基准锚点（E 盘逐项实核 OK）

- **仓库 6 宫格总览图**：`tasks/ep01_assets_0cny/ep01_6scenes_anchor_sheet.jpg`

| 场景段 | 本机精确路径 | 实核状态与大小 | 备注 |
| :--- | :--- | :---: | :--- |
| `01 晨间灶房（S03–S09）` | `E:\tianliang-assets\ep01\ep01_shot02_kf.png` | **OK** (`6,563,611 B`) | 复用镜 `S06` 同源 |
| `02 上午古庙（S10–S21）` | `E:\tianliang-assets\ep01\verify_test2_s15\ep01_S15_P1_mother_kf_clean_720p.jpg` | **OK** (`143,299 B`) | 去伪字干净版（母亲侧） |
| `02 上午古庙（S10–S21）` | `E:\tianliang-assets\ep01\verify_test2_s15\ep01_S15_P2_aman_kf_clean_720p.jpg` | **OK** (`134,963 B`) | 去伪字干净版（阿满侧） |
| `02 上午古庙（供桌基准）` | `E:\tianliang-assets\ep01\ep01_shot04_kf.png` | **OK** (`5,962,920 B`) | `S19`/`S21` 古庙供桌暖光基准 |
| `03 午后老槐树（S22–S37）` | `E:\tianliang-assets\ep01\verify_s23_b2_retest\ep01_S23_B2_retest_kf.png` | **OK** (`6,147,667 B`) | Muse 签收人群标杆 |
| `04 黄昏返程（S38–S41）` | `E:\tianliang-assets\ep01\ep01_shot07_kf.png` | **OK** (`6,803,415 B`) | 复用镜 `S38` 同源 |
| `05 入夜油灯（S42–S60）` | `E:\tianliang-assets\ep01\verify_test1b_s43\ep01_S43_kf_clean_720p.jpg` | **OK** (`130,796 B`) | **已修正路径：必须用此去字干净版**（非原图 `ep01_S43_kf.png`） |
| `06 深夜月光（S61–S67）` | `E:\tianliang-assets\ep01\ep01_shot11_kf.png` / `ep01_shot13_kf.png` | **OK** (`5,480,568 B` / `5,637,184 B`) | 复用镜 `S61`/`S67` 同源 |

---

## 二、6 段主色调色卡 Hex（已冻结，30 个精准 Hex）

- **色卡视觉图**：`tasks/ep01_assets_0cny/ep01_6phase_color_palette.png`
- **结构化冻结表**：`tasks/ep01_assets_0cny/ep01_6phase_color_palette_hex.md` / `tasks/ep01_assets_0cny/ep01_6phase_color_palette_hex.json`

---

## 三、核心角色与道具资产清单（E 盘逐项实核 OK）

| 类别 | 资产名称 | 本机定版精确路径 | 实核状态与大小 | 当前审定状态与硬锚点 |
| :---: | :--- | :--- | :---: | :--- |
| **角色** | **阿满**（8 岁） | `E:\tianliang-assets\aman\aman_character_sheet_v3.png`（附 `aman_action_sheet_v3.png` `5,586,730 B`、`aman_expression_grid_3x3_v3.png` `6,106,020 B`） | **OK** (`1,840,730 B`) | **已冻结**：灰蓝米白滚边右衽短褂、左耳单缕垂发、脑后蓝布小揪揪 |
| **角色** | **石头**（10 岁） | `E:\tianliang-assets\shitou\shitou_character_sheet_v1.png` | **OK** (`5,929,644 B`) | **已冻结**：两鬓推齐短寸、暖姜黄立领盘扣短褂配深褐腰带、比阿满高半头 |
| **角色** | **母亲**（30+岁） | `E:\tianliang-assets\mother\mother_character_sheet_v1.png` | **OK** (`5,948,694 B`) | Muse 初审 85+ 过待用户终判：**交领右衽/左襟压右襟/领口 `y` 字形**、米白围裙 |
| **角色** | **父亲**（30+岁） | `E:\tianliang-assets\father\father_character_sheet_v1.png` | **OK** (`6,043,489 B`) | Muse 初审 85+ 过待用户终判：小丸子髻木簪、国字脸短胡茬 |
| **道具** | **童年暗红木新签** | `E:\tianliang-assets\props\redwood_lot_new_childhood_v3.png` | **OK** (`1,381,850 B`) | **已冻结**：暗红木新木纹、朱红尖头、竖排「下下签」；`S21` 扔红布后彻底光身 |
| **道具** | **成年旧暗红木签** | `E:\tianliang-assets\props\redwood_lot_old_adult_v3.png` | **OK** (`1,376,268 B`) | **已冻结**（后续集用） |
| **道具** | **鲜亮朱红布条** | `E:\tianliang-assets\props\red_cloth_strip_fortune_v2.png` | **OK** (`1,749,466 B`) | **已冻结**：`S19` 全程严格仅 1 条，`S21` 扯扔后不再出现 |

---

## 四、豆包 107 句锁定语音与全员 4 主角参考音频池（已全量拼齐并 `ffprobe` 实核）

- **统一参考音频目录**：`E:\tianliang-assets\ep01\voice_pro\ref_voices\`（全部为 `mp3 / 44100 Hz / mono / 128 kbps` 干净单人声，可直接供 Seedance 2.5 `role: "reference_audio"` 绑定）

| 角色 | 107 句锁定句数 | 拼接源句 | 本机精确路径 | `ffprobe` 实测时长与电平 | 状态 |
| :---: | :---: | :--- | :--- | :--- | :---: |
| **阿满** | 47 + 6 独白 | `#27 + #29` | `E:\tianliang-assets\ep01\voice_pro\ref_voices\ref_voice_aman_doubao.mp3` | `4.032s`｜`44100 Hz`｜mean `-23.2 dB` / max `-6.3 dB` (`65,663 B`) | **已实测绑定成功** |
| **母亲** | 36 | `#26 + #28` | `E:\tianliang-assets\ep01\voice_pro\ref_voices\ref_voice_mother_doubao.mp3` | `5.160s`｜`44100 Hz`｜mean `-21.7 dB` / max `-5.2 dB` (`83,635 B`) | **已实测绑定成功** |
| **石头** | 14 | `#36 + #38 + #40` | `E:\tianliang-assets\ep01\voice_pro\ref_voices\ref_voice_shitou_doubao.mp3` | `4.584s`｜`44100 Hz`｜mean `-20.9 dB` / max `-3.5 dB` (`74,440 B`) | **新拼齐验轨 OK** |
| **父亲** | 3 | `#08 + #85 + #93` | `E:\tianliang-assets\ep01\voice_pro\ref_voices\ref_voice_father_doubao.mp3` | `4.656s`｜`44100 Hz`｜mean `-23.6 dB` / max `-5.2 dB` (`75,694 B`) | **新拼齐验轨 OK** |
| **成年旁白** | 1 | `#01` 单句 | `E:\tianliang-assets\ep01\voice_pro\ep01_v4_912_107lines\lines\001_成年旁白.mp3` | 实核 **OK** (`35,181 B`) | `S01` 已复用免新生成 |

---

## 五、`seed` 与 `prompt_version` 统一归档台账

- **权威台账文件**：`tasks/ep01_assets_0cny/ep01_generation_ledger.jsonl`（29 条全量规范，`S15_seedance_native_8s` 状态为 `muse_reviewed_pass_pending_user_audio_final`，真实 `seed: "93573"`）。
