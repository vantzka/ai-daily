# 卡点与阶段回执：第 1 集 4 条配音样本已完成（0 元）+ Seedance 2.5 需控制台一键开通

- **类型**：卡点
- **任务名**：开通 Seedance 2.5、同镜 6 双跑 `flash 720p` 与 `标准 720p` 各 5 秒对比 + 并行配音样本
- **结果（状态）**：部分完成 / 已阻塞（4 条配音样本 0 元已完成；视频双跑脚本已就绪，因火山方舟控制台尚未点选开通两个 Seedance 2.5 模型服务返回 `ModelNotOpen`，等待用户控制台一键开通后立即续跑，当前新增费用 ¥0.00）
- **已完成项（0 元配音试听样本，`edge-tts` 生成）**：
  - 成年阿满温润怀旧旁白（`zh-CN-YunxiNeural`）：`E:\tianliang-assets\ep01\voice_samples\01_narrator_yunxi_warm.mp3`（73.3 KB）
  - 成年阿满沉稳沧桑旁白（`zh-CN-YunjianNeural`）：`E:\tianliang-assets\ep01\voice_samples\02_narrator_yunjian_mature.mp3`（79.5 KB）
  - 童年阿满机灵童声（`zh-CN-YunxiaNeural`）：`E:\tianliang-assets\ep01\voice_samples\03_aman_child_yunxia.mp3`（56.0 KB）
  - 母亲温柔责备女声（`zh-CN-XiaoxiaoNeural`）：`E:\tianliang-assets\ep01\voice_samples\04_mother_xiaoxiao_gentle.mp3`（88.5 KB）
- **卡点说明（视频双跑，0 元未扣费）**：
  - 已向火山方舟异步视频接口（`POST /api/v3/contents/generations/tasks`）测试提交镜 6 首帧任务，两模型均返回 HTTP 404 `ModelNotOpen`（未开通模型服务，0 扣费、未自动重试）。
  - **解除方式（需用户本人操作，不索要密码/验证码）**：登录火山方舟「开通管理」页 <https://console.volcengine.com/ark/region:ark+cn-beijing/openManagement> ，勾选开通以下两项模型后回复「已开通」，我将立即在 1–2 分钟内跑完镜 6 双版本 720p 5 秒对比并回报精确 Token 与实测费用：
    1. `Doubao-Seedance-2.5`（`doubao-seedance-2-5-260628`）
    2. `Doubao-Seedance-2.5-flash`（`doubao-seedance-2-5-flash-261115`）
- **是否触发人工拍板红线**：否（用户已购买 200 元包并批准双跑，仅需用户在控制台点选开通服务）
- **文件路径**：
  - 配音样本目录：`E:\tianliang-assets\ep01\voice_samples\`（4 条 MP3）
  - 本回执：`E:\ai-daily\tasks\receipts\2026-12-18-ep01-shot06-video-blocker-and-voice.md`
- **未完成项**：
  - `E:\tianliang-assets\ep01\video_test\shot06_seedance25_flash_720p_5s.mp4`（待控制台开通后立即生成）
  - `E:\tianliang-assets\ep01\video_test\shot06_seedance25_std_720p_5s.mp4`（待控制台开通后立即生成）
