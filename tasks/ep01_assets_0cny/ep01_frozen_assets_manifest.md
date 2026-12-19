# 《天凉好个秋》EP01 0 元资产冻结总清单（Frozen Assets Manifest v2.0 · 成套锁升级版）

- **更新时间**：2026-12-19 13:22 +08:00｜**本轮补锁消耗**：**现金 ¥0、图包 ¥0、灵感值 0**

---

## 一、4 大核心角色母卡（E 盘实核 OK）
| 角色 | 本机精确路径 | 状态 | 职责边界 |
| :---: | :--- | :---: | :--- |
| **阿满** | `E:\tianliang-assets\aman\aman_character_sheet_v3.png` | **已冻结** | 仅锁五官/左耳垂发/蓝布小揪揪/灰蓝米白滚边右衽短褂 |
| **石头** | `E:\tianliang-assets\shitou\shitou_character_sheet_v1.png` | **已冻结** | 仅锁五官/短寸/暖姜黄立领盘扣短褂/深褐腰带/比阿满高半头 |
| **母亲** | `E:\tianliang-assets\mother\mother_character_sheet_v1.png` | **已冻结** | 仅锁五官/低圆髻/青灰交领右衽 `y` 字领口/米白围裙 |
| **父亲** | `E:\tianliang-assets\father\father_character_sheet_v1.png` | **已冻结** | 仅锁五官/小丸子髻木簪/短胡茬/粗布衫 |

---

## 二、4 大场景空镜资产图（庙会/集市/河道/家宅，0 元既有帧裁取）
- **仓库 2×2 场景总览图**：`tasks/ep01_assets_0cny/ep01_4scenes_empty_anchors.jpg`
- **本机独立 720p 场景空镜目录**：`E:\tianliang-assets\ep01\scene_anchors\`
  1. **庙会（古庙大殿）**：`E:\tianliang-assets\ep01\scene_anchors\scene_01_temple_fair.jpg`（源自 `ep01_shot04_kf.png`）
  2. **集市（庙会街巷）**：`E:\tianliang-assets\ep01\scene_anchors\scene_02_market_street.jpg`（源自 `G05` `0.20s`）
  3. **河道（黄昏奇观）**：`E:\tianliang-assets\ep01\scene_anchors\scene_03_river_dusk.jpg`（源自 `G20` `0.20s`）
  4. **家宅（农家灶房）**：`E:\tianliang-assets\ep01\scene_anchors\scene_04_homestead_kitchen.jpg`（源自 `ep01_shot02_kf.png`）
- **既有 6 宫格场景锚点 + 30 色卡 Hex**：`ep01_6scenes_anchor_sheet.jpg`、`ep01_6phase_color_palette_hex.md`/`.json`

---

## 三、站位图、职责声明模板与表演设计规范
- **饭桌段统一站位图（`S42–S60`，母左朝右 / 满右朝左 / 油灯居中 / 父右后）**：`tasks/ep01_assets_0cny/ep01_dining_table_blocking_diagram.png`
- **提示词 `@素材` 职责声明模板**：`tasks/ep01_assets_0cny/ep01_prompt_role_declaration_template.md`
- **`G17`（`S33+S34`）逐句物理表演设计表**：`tasks/ep01_assets_0cny/ep01_g17_acting_sheet.md`

---

## 四、豆包多情绪表演参考音频池（石头/阿满已升级至 8–12s 表演样本）
- **统一目录**：`E:\tianliang-assets\ep01\voice_pro\ref_voices\`（全部 `mp3 / 44100 Hz / mono / 128 kbps`）

| 角色 | 版本 | 拼接源句（含多情绪/气口/停顿/重音） | 本机路径 | `ffprobe` 实测时长与电平 |
| :---: | :---: | :--- | :--- | :--- |
| **石头（童年主用）** | **v3 童声簇表演版** | `#36 + #42 + #45 + #51 + #62` | `ref_voice_shitou_child_acting_10s.mp3` | **`10.412s`**｜`44100 Hz`（清亮调皮男童声） |
| **大石头（留用）** | v2 低沉版（留长大后） | `#38 + #53 + #54 + #56 + #58` | `ref_voice_shitou_acting_10s.mp3` | `11.330s`｜mean `-20.7 dB` / max `-3.6 dB` |
| **阿满** | **v2 表演版（推荐）** | `#27 + #55 + #57 + #29 + #59` | `ref_voice_aman_acting_10s.mp3` | **`11.066s`**｜mean `-24.1 dB` / max `-6.3 dB` |
| **母亲** | v1 稳定版 | `#26 + #28` | `ref_voice_mother_doubao.mp3` | `5.160s`｜mean `-21.7 dB` / max `-5.2 dB` |
| **父亲** | v1 稳定版 | `#08 + #85 + #93` | `ref_voice_father_doubao.mp3` | `4.656s`｜mean `-23.6 dB` / max `-5.2 dB` |

---

## 五、核心道具与统一台账
- 道具（均实核 OK）：`redwood_lot_new_childhood_v3.png`、`redwood_lot_old_adult_v3.png`、`red_cloth_strip_fortune_v2.png`。
- 统一台账：`tasks/ep01_assets_0cny/ep01_generation_ledger.jsonl`（65 条）。
