# 任务回执：90 秒样片 v2 副本合成完成（0 元，仅替换镜 6 v2，原版完整保留）

- **类型**：回执
- **任务名**：以 `shot06_v2_std_720p_5s.mp4` 替换镜 6，本地 0 元另出 90 秒样片 v2 及无声母版供用户双版对比
- **结果（状态）**：已完成（0 元成本，未调用任何付费接口，原版 `ep01_sample_90s.mp4` 与无声母版均完整保留未覆盖；专业配音继续等用户放好豆包/MiniMax 密钥）
- **是否触发人工拍板红线**：否

---

## 一、双版 90 秒样片实测规格对照（`ffprobe` 实测，1280×720 24fps H.264）

| 版本 | 类型 | 文件路径 | 精确时长 | 文件大小 | 差异说明 |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **原版 v1** | 带氛围音样片 | `E:\tianliang-assets\ep01\ep01_sample_90s.mp4` | **89.04 s** | **30.94 MB**（`32,442,784` B） | 完整保留未覆盖（镜 6 为原版 `std`） |
| **原版 v1** | 纯净无声母版 | `E:\tianliang-assets\ep01\ep01_sample_90s_silent_master.mp4` | **89.04 s** | **28.87 MB**（`30,269,607` B） | 完整保留未覆盖 |
| **副本 v2** | 带氛围音样片 | `E:\tianliang-assets\ep01\ep01_sample_90s_v2.mp4` | **89.04 s** | **30.25 MB**（`31,721,259` B） | 仅替换镜 6 为三层构图 `shot06_v2_std_720p_5s.mp4`，其余 12 镜/节奏/转场/氛围音完全一致 |
| **副本 v2** | 纯净无声母版 | `E:\tianliang-assets\ep01\ep01_sample_90s_v2_silent_master.mp4` | **89.04 s** | **28.18 MB**（`29,548,054` B） | 供后续叠专业配音与精混音 |

---

- **文件路径**：
  - `E:\tianliang-assets\ep01\ep01_sample_90s.mp4`（原版 v1）
  - `E:\tianliang-assets\ep01\ep01_sample_90s_silent_master.mp4`（原版无声母版）
  - `E:\tianliang-assets\ep01\ep01_sample_90s_v2.mp4`（新副本 v2）
  - `E:\tianliang-assets\ep01\ep01_sample_90s_v2_silent_master.mp4`（新副本无声母版）
  - 本结果回执：`E:\ai-daily\tasks\receipts\2026-12-18-ep01-sample-90s-v2-done.md`
- **未完成项**：等待用户对比 v1/v2 两版 90 秒样片定版，以及放好豆包/MiniMax 密钥后推进专业配音。
