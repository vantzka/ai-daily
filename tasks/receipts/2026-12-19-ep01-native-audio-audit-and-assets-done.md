# 任务回执：EP01 可灵 3.0 原生音频 API 官方核实 + 58 镜主链成本重算 + 0 元资产冻结补项完成（实扣 ¥0）

- **类型**：回执
- **任务名**：官网只读核实可灵 3.0 API 原生音频参数/音色绑定/720p 有声计价；按 58 待生成镜分对白/无对白重算 API vs 网页铂金成本；完成 6 段主色调色卡 Hex 提取与统一生成台账补齐
- **结果（状态）**：已完成（**全程现金 ¥0、零灵感值 [账号余 `5` 未动]、零积分；三项均已落盘并推送 `main`；批量预算继续冻结，不催用户听审**）
- **文件路径**：
  - **官网核实与 58 镜重算正式报告**：`tasks/2026-12-19-ep01-kling30-native-audio-api-and-cost.md`
  - **6 段主色调色卡 Hex 冻结表（MD + JSON）**：
    - `tasks/ep01_assets_0cny/ep01_6phase_color_palette_hex.md`
    - `tasks/ep01_assets_0cny/ep01_6phase_color_palette_hex.json`
  - **补齐后的统一生成台账（28 条全量规范化）**：`tasks/ep01_assets_0cny/ep01_generation_ledger.jsonl`
  - **接单回执**：`tasks/receipts/2026-12-19-ep01-native-audio-audit-and-assets-accept.md`
  - **本完成回执**：`tasks/receipts/2026-12-19-ep01-native-audio-audit-and-assets-done.md`
- **未完成项**：待用户听审 `ep01_S15_P2_kling30_native_audio_3s.mp4` 及后续路线拍板（不催促）；批量继续冻结。

---

## 一、三项核心结论摘要（均附官网 URL 与核查时间 `2026-12-19 03:15`）

1. **Kling 3.0 API 原生音频与豆包音色绑定核实**：
   - **有声参数**：新版 `POST /image-to-video/kling-3.0` 与 `POST /omni-video/kling-3.0-omni` 均在 `settings` 中设 `audio: "native"`、`resolution: "720p"`；旧版 `POST /v1/videos/image2video` 设 `model_name: "kling-v3"`、`sound: "on"`、`mode: "std"`（720p）。《视频能力地图》（`klingai.com/document-api/guides/capability-map/video`）确认均支持 720p 有声。
   - **豆包音色绑定**：官方 `POST /v1/general/custom-voices` 支持上传外部 `.mp3`/`.wav`（干净单人声 **5–30s**）生成 `voice_id`（仅 `0.05 积分/次 = ¥0.05/次`，4 主角共 `¥0.20`）。但能力地图明确：**普通 `Kling 3.0` 图生视频不支持音色参考（`-`）**；须走 **`Kling 3.0 Omni`**（`✓ 仅支持通过主体绑定音色`），即先把 `voice_id` 通过 `element_voice_id` 绑定到多图人物主体（`POST /v1/general/advanced-custom-elements`），再在 Omni 中引用首帧 + 主体生成。
   - **720p 有声 API 官方计价**（`klingai.com/document-api/pricing/base/video`）：`Kling 3.0` 无声 `0.6 积分/秒` / **有声 `0.9 积分/秒（¥0.90/秒）`**；**`Kling 3.0 Omni` 无参考视频 × 720p 有声仅 `0.8 积分/秒（¥0.80/秒）`**（反而更省 `0.1 积分/秒` 且支持音色绑定）。
2. **58 待生成镜（表定 256s / Kling 3s 起步计费 257s / 加 3 镜物理拆 260s）成本重算（含 20% 重跑）**：
   - 拆分：纯无台词 L0 5 镜 `21s` + 弱口型 L0 2 镜 `8s` + 强对白 51 镜 `228s`（物理拆 3 镜后 `231s`）。
   - **API 进阶试用包**：2 包（200 积分）**均不够**（差 `39.76–80.80` 积分）；**买 3 包（300 积分，¥210–¥270）全口径够用**：混合推荐+3 镜物理拆下，`Kling 3.0 Omni` 需 `242.64 积分`（余 **`+57.36`**），`Kling 3.0` 需 `270.36 积分`（余 `+29.64`）。
   - **网页铂金月卡（¥266 / 3000 灵感值，9 灵感值/秒有声、6 灵感值/秒无声）**：**全口径够用**（混合+3 镜拆需 `2,703.6`，余 **`+296.4`**；全开有声+3 镜拆需 `2,808.0`，余 `+192.0`）。
3. **0 元资产冻结补项**：
   - 6 段主色调色卡 30 个精准 Hex 已结构化落盘（MD + JSON）；
   - `ep01_generation_ledger.jsonl` 已补全遗漏的 `S23_B2_AB_kling30`（24 灵感值，任务 `329585403200702`），统一规范全部 28 条记录的 `seed`、`prompt_version`、`audio_mode`、`asset_ref_path` 及最新审片状态（`S15` 无声版已标 `user_final_fail_av_sync`）。
- **实扣确认**：现金 **¥0**，可灵余额 **`5` 灵感值未动**，火山图包未动。
