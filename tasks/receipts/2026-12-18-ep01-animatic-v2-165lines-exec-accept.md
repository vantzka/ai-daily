# 任务卡确认（接单回执）：批准豆包 2.0 配音并执行 Animatic v2（165 句）粗剪

- **类型**：回执
- **任务名**：使用已定档豆包语音合成 2.0 全员音色生成 165 句新台词配音，并完成 Animatic v2 动态分镜粗剪
- **预计完成时间**：约 5～8 分钟（预计 2026-12-18 21:18 前完成）
- **执行范围**：
  - 拉取 `E:\ai-daily\tasks\` 核对是否有补充台词/说话人文件；
  - 调用豆包语音合成 2.0（`seed-tts-2.0`）已定档全员音色 + 逐句情绪 `context_texts` 指令合成全部 165 句（1,406 汉字 / 1,704 含标点字符，估算约 ¥0.70～¥0.85，试用额度内实扣 ¥0），失败不自动重试，存至 `E:\tianliang-assets\ep01\voice_pro\ep01_v2_165lines\`；
  - 本地 0 元按 1.0x 原速配音驱动 13 张既有静图 + 3 处宣纸文字卡占位（含镜 10 空镜转场、角标与底部台词字幕、五声氛围底音），合成输出 `E:\tianliang-assets\ep01\ep01_animatic_v2_165lines.mp4` 及时间轴表 `E:\tianliang-assets\ep01\ep01_animatic_v2_timeline.md`；
  - 绝不覆盖既有 Animatic v1（`ep01_animatic_rough_cut.mp4`）或既有成片。
- **结果（状态）**：已接单，执行中
- **文件路径**：
  - 165 句配音目录：`E:\tianliang-assets\ep01\voice_pro\ep01_v2_165lines\`
  - 预定粗剪成片：`E:\tianliang-assets\ep01\ep01_animatic_v2_165lines.mp4`
- **未完成项**：生成 165 句配音、渲染 Animatic v2 粗剪并推送完成回执
