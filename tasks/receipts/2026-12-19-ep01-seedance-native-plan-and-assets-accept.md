# 任务卡确认（接单回执）

- **类型**：回执
- **任务名**：EP01 台账状态更新 + Seedance 2.5 原生多参考智能分镜全片成本重算 + 下一批 3 条代表性测试报批单 + 0 元资产冻结总清单补齐
- **结果（状态）**：已接单执行中
- **预计完成时间**：约 8–12 分钟内（2026-12-19 03:42 前）
- **执行范围**：
  - 更新 `tasks/ep01_assets_0cny/ep01_generation_ledger.jsonl` 中 `S15_seedance_native_8s` 状态为 `muse_reviewed_pass_pending_user_audio_final`；
  - 按实测 `8s = ¥12.159`（约 `¥1.52/秒`）将 58 待生成镜按场次与对白句组做智能分镜合并重算总秒数与总价（含 20% 重跑），并与可灵原生 API/铂金路线对比；
  - 编制下一批 3 条代表性测试报批单（L1 单人特写、L0 无对白动作镜、夜景油灯类各 1 条，只备单不生成）；
  - 补齐 0 元资产冻结总清单（场景基准、色卡 Hex、道具清单、豆包参考音频清单、`seed` 与 `prompt_version` 归档）并推送仓库与完成回执。
  - **不涉及**：全程现金 **¥0**、零灵感值、不生成图/视频，批量预算继续冻结。
- **文件路径**：
  - `tasks/receipts/2026-12-19-ep01-seedance-native-plan-and-assets-accept.md`
  - `tasks/ep01_assets_0cny/ep01_generation_ledger.jsonl`
  - `tasks/2026-12-19-ep01-seedance-native-plan-and-3tests.md`（拟建）
  - `tasks/ep01_assets_0cny/ep01_frozen_assets_manifest.md`（拟建）
- **未完成项**：待完成台账更新、成本重算、3 条测试报批单、资产冻结清单与完成回执推送。
