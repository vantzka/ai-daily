# 《天凉好个秋》EP01 0 元资产冻结总清单（Frozen Assets Manifest v1.0）

- **汇总时间**：2026-12-19 03:35 +08:00｜**操作消耗**：**¥0**
- **用途**：全集批量生成前的单一权威资产索引，覆盖场景基准、色卡 Hex、角色/道具三视图、豆包参考音频池及 `seed`/`prompt_version` 统一台账。

---

## 一、6 大场景基准锚点（已冻结）

- **仓库 6 宫格总览图**：`tasks/ep01_assets_0cny/ep01_6scenes_anchor_sheet.jpg`
- **本机标杆高分基准帧**：
  1. `01 晨间灶房（S03–S09）`：`E:\tianliang-assets\ep01\ep01_shot02_kf.png`（及复用镜 `S06`）
  2. `02 上午古庙庙会（S10–S21）`：`E:\tianliang-assets\ep01\verify_test2_s15\ep01_S15_P1_mother_kf_clean_720p.jpg` / `ep01_S15_P2_aman_kf_clean_720p.jpg`（去伪字干净版）
  3. `03 午后老槐树下（S22–S37）`：`E:\tianliang-assets\ep01\verify_s23_b2_retest\ep01_S23_B2_retest_kf.png`（Muse 签收人群标杆）
  4. `04 黄昏返程（S38–S41）`：`E:\tianliang-assets\ep01\ep01_shot07_kf.png`（复用镜 `S38`）
  5. `05 入夜油灯饭桌（S42–S60）`：`E:\tianliang-assets\ep01\verify_test1b_s43\`（干净无字版 `S43` 首帧）
  6. `06 深夜月光接管（S61–S67）`：`E:\tianliang-assets\ep01\ep01_shot11_kf.png` / `ep01_shot13_kf.png`（复用镜 `S61`/`S67`）

---

## 二、6 段主色调色卡 Hex（已冻结，30 个精准 Hex）

- **色卡视觉图**：`tasks/ep01_assets_0cny/ep01_6phase_color_palette.png`
- **结构化冻结表**：`tasks/ep01_assets_0cny/ep01_6phase_color_palette_hex.md`（人类可读） / `tasks/ep01_assets_0cny/ep01_6phase_color_palette_hex.json`（机器可读）

---

## 三、核心角色与道具资产清单

| 类别 | 资产名称 | 定版文件路径（本机） | 当前审定状态 | 硬锚点铁律 |
| :---: | :--- | :--- | :---: | :--- |
| **角色** | **阿满**（8 岁主角） | `E:\tianliang-assets\aman\aman_character_sheet_v3.png`（附 `aman_action_sheet_v3.png`、`aman_expression_grid_3x3_v3.png`） | **已冻结** | 灰蓝米白滚边右衽短褂、左耳单缕垂发、脑后蓝布小揪揪 |
| **角色** | **石头**（10 岁玩伴） | `E:\tianliang-assets\shitou\shitou_character_sheet_v1.png` | **已冻结** | 两鬓推齐短寸、暖姜黄立领盘扣短褂配深褐腰带、比阿满高半头 |
| **角色** | **母亲**（30+岁） | `E:\tianliang-assets\mother\mother_character_sheet_v1.png` | Muse 初审 85+ 过，待用户终判 | 低圆发髻、青灰粗布衫**交领右衽/左襟压右襟/领口 `y` 字形**、米白围裙（以正面三视图衣襟为准） |
| **角色** | **父亲**（30+岁） | `E:\tianliang-assets\father\father_character_sheet_v1.png` | Muse 初审 85+ 过，待用户终判 | 小丸子髻木簪、国字脸短胡茬、朴实粗布衫 |
| **道具** | **童年暗红木新签** | `E:\tianliang-assets\props\redwood_lot_new_childhood_v3.png` | **已冻结** | 暗红木新木纹、鲜亮朱红尖头、竖排清晰「下下签」三字；`S21` 扔红布后全程光身无红布 |
| **道具** | **成年旧暗红木签** | `E:\tianliang-assets\props\redwood_lot_old_adult_v3.png` | **已冻结**（后续集用） | 岁月磨损旧木纹，与童年新签区分年代感 |
| **道具** | **鲜亮朱红布条** | `E:\tianliang-assets\props\red_cloth_strip_fortune_v2.png` | **已冻结** | `S19` 全程严格仅 1 条系在签腰，`S21` 扯扔后不再出现 |
| **道具** | **白供糕与供桌/竹签筒/油灯** | 锚定于 `S15_P2`、`S23_B2_retest`、`S43` 基准帧（暂无需单出三视图） | 随场景帧复用 | 保持崭新洁白方形供糕与古旧深褐木桌新旧反差 |

---

## 四、豆包 107 句锁定语音与多模态参考音频清单（`ep01_v4_912_107lines\lines\`）

| 角色 | 107 句锁定句数 | 豆包定档音色定位 | 参考音频状态与路径（供 Seedance 2.5 `reference_audio` 绑定） |
| :---: | :---: | :--- | :--- |
| **阿满** | **47 句**（+ 独白 **6 句** = 53 句） | 8 岁天才童声自然化 V2 | **已拼好并验证绑定成功**：`E:\tianliang-assets\ep01\verify_test2_s15\ref_voice_aman_doubao.mp3`（`#27+#29`，4.0s） |
| **母亲** | **36 句** | 30+岁温柔妈妈（严厉/温柔可切） | **已拼好并验证绑定成功**：`E:\tianliang-assets\ep01\verify_test2_s15\ref_voice_mother_doubao.mp3`（`#26+#28`，5.1s） |
| **石头** | **14 句** | 10 岁男孩（比阿满大 2 岁略粗） | 待 0 元拼接（拟取 `036_石头.mp3`+`038_石头.mp3`+`040_石头.mp3` 拼 ~5s 干净单人声） |
| **父亲** | **3 句** | 淳朴憨厚成年男声 | 待 0 元拼接（拟取 `008_父亲.mp3`+`085_父亲.mp3`+`093_父亲.mp3` 拼 ~5s 干净单人声） |
| **成年旁白** | **1 句** | 沉稳成年回忆旁白（仅 `S01` 复用镜用） | 已有单句 `001_成年旁白.mp3`（`S01` 已复用，无需新生成） |

---

## 五、`seed` 与 `prompt_version` 统一归档台账

- **权威台账文件**：`tasks/ep01_assets_0cny/ep01_generation_ledger.jsonl`（共 **29 条**全量记录，覆盖早期 13 镜、S23 三轮迭代、S23 可灵 A/B、父母基准表、S43、S15 关键帧/无声版/可灵原生 3s/Seedance 原生 8s）。
- **字段完整性**：每条均已统一规范 `shot_id`、`asset_type`、`model`、`prompt_version`、`seed`（含 `S15_seedance_native_8s` 实测返回 `seed: "93573"`；历史未显式暴露项如实标 `random(api_unspecified)` / `random(web_ui_unexposed)`，零编造）、`task_id`、`duration_sec`、`tokens`、`cost_cny`、`status`、`timestamp`、`audio_mode`、`asset_ref_path`。
- **最新状态同步**：`S15_seedance_native_8s` 已更新为 `muse_reviewed_pass_pending_user_audio_final`。
