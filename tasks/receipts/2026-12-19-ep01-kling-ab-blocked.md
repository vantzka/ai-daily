# 任务卡点上报：可灵 A/B 单镜对比（批准 ¥3 内）缺少本机 API 凭据与可灵账户登录态

- **类型**：卡点
- **任务名**：用 `ep01_S23_B2_retest_kf.png` 同首帧在可灵（Kling 3.0 720P 无声）生成 1 条 A/B 对比视频（批准 ¥3 内），抽帧传仓库供 Muse 对比
- **结果（状态）**：已阻塞（**本机无任何可灵 API Key / AccessKey / SecretKey 文件或环境变量，且未登录可灵控制台；严守红线未擅自充值或买大额资源包，实扣 ¥0**）
- **文件路径**：
  - 同首帧素材（已就绪）：`E:\tianliang-assets\ep01\verify_s23_b2_retest\ep01_S23_B2_retest_kf.png`
  - 完整视频提示词全文（已就绪）：`tasks/2026-12-19-ep01-s23-b2-retest-ready-pack.md`（第三节）
  - 预定可灵 A/B 存放目录：`E:\tianliang-assets\ep01\verify_kling_ab\`
  - 预定仓库审片目录：`tasks/ep01_kling_ab_review/`
- **未完成项**：待用户提供可灵 API 凭据（或于网页端生成下载 1 条视频）后，立即 0 元完成 1.0x 合声、像素量化与抽帧推送。

---

## 卡点原因与两条解锁方案（实扣 ¥0）

1. **实查结果**：本机 `E:\` 仅存有豆包 TTS、MiniMax、Seedream/火山方舟 3 份 Key 文件，**无任何可灵凭据**；且可灵 API 最低资源包起购门槛在登录态可见，可能高于已批准的 ¥3 上限。
2. **解锁路径二选一（请用户拍板）**：
   - **路径 A（网页端最快/最省，推荐）**：您登录可灵网页端（`https://app.klingai.com/cn/`，可先用账户免费灵感值，实花 ¥0–¥3），上传 `E:\tianliang-assets\ep01\verify_s23_b2_retest\ep01_S23_B2_retest_kf.png` 并粘贴就绪包第三节视频提示词，选 **Kling 3.0 / 720P / 无声 / 4s（或最短 5s）** 生成 1 条视频保存至 `E:\tianliang-assets\ep01\verify_kling_ab\`；我收到后 **0 元 1 分钟内** 完成 1.0x 原速合声、`0.2s/3.6s` 像素标尺量化、3×2 审片帧并推送至 `tasks/ep01_kling_ab_review/` 交 Muse 做同首帧 A/B 裁决。
   - **路径 B（API 通道）**：您在可灵开放平台（`https://app.klingai.com/cn/dev/pricing`）核实最低视频资源包价格并决定是否购买（若超 ¥3 需您拍板），将 AccessKey/SecretKey 仅存于本机 `E:\KlingAPI.txt`（绝不进仓库）后告知，我立即一键调 API 完成生成与抽帧回执。
