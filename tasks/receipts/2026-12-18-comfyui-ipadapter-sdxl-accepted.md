# 接单回执：本地 ComfyUI 安装 SDXL IP-Adapter 锁锚点实测（0 元）

- **类型**：回执
- **任务名**：安装 `ComfyUI_IPAdapter_plus` 与官方 SDXL IP-Adapter 权重至 `E:\ComfyUI`，以定稿母卡 `aman_character_sheet_v3.png` 为参考图实测 3 张 1024×1024 不同景别/动作的锚点锁定能力
- **结果（状态）**：已接单（已完成下载前官方来源/确切大小/许可核实，先推接单回执再动手安装与实测）
- **任务卡确认**：
  - **任务名**：ComfyUI SDXL IP-Adapter 安装与阿满 v3 三锚点锁图实测
  - **预计完成时间**：约 8–12 分钟（含 3.38 GB 官方权重下载与 3 张 4070 实测）
  - **执行范围**：
    - 严格限定在 `E:\ComfyUI\`（不进 C 盘、不覆盖现有 `venv`、`animagine-xl-3.1.safetensors` 与 `flux1-schnell-fp8.safetensors`）；
    - 参考图仅使用现有定稿母卡 `E:\tianliang-assets\aman\aman_character_sheet_v3.png`（不触碰 `candidate_r1`、不覆盖母卡、不重出表情/动作表）；
    - 0 元成本，不碰 Seedance、不调任何付费 API。
- **下载前官方来源、确切大小与许可核实（0 字节 `HEAD` 实测）**：
  1. **ComfyUI 节点仓库**：`https://github.com/cubiq/ComfyUI_IPAdapter_plus`（安装至 `E:\ComfyUI\custom_nodes\ComfyUI_IPAdapter_plus`，开源许可：**GPL-3.0**）
  2. **SDXL IP-Adapter Plus 权重**：`https://huggingface.co/h94/IP-Adapter/resolve/main/sdxl_models/ip-adapter-plus_sdxl_vit-h.safetensors`（腾讯 AI Lab 官方仓库 `h94/IP-Adapter`，许可：**Apache 2.0**；精确大小：**`847,517,512` 字节 = 847.52 MB / 808.26 MiB**；存至 `E:\ComfyUI\models\ipadapter\ip-adapter-plus_sdxl_vit-h.safetensors`）
  3. **配套 CLIP Vision ViT-H 编码器**：`https://huggingface.co/h94/IP-Adapter/resolve/main/models/image_encoder/model.safetensors`（官方仓库 `h94/IP-Adapter`，许可：**Apache 2.0**；精确大小：**`2,528,373,448` 字节 = 2.53 GB / 2.355 GiB**；存至 `E:\ComfyUI\models\clip_vision\CLIP-ViT-H-14-laion2B-s32B-b79K.safetensors`）
- **是否触发人工拍板红线**：否（0 元开源本地实测）
- **文件路径**：
  - 本接单回执：`E:\ai-daily\tasks\receipts\2026-12-18-comfyui-ipadapter-sdxl-accepted.md`
  - 预计产出结果回执：`E:\ai-daily\tasks\receipts\2026-12-18-comfyui-ipadapter-sdxl-done.md`
- **未完成项**：
  - 安装节点与下载上述官方权重至 `E:\ComfyUI\`
  - 出 3 张 1024×1024 不同景别/动作实测图，逐张目视核验右衽、垂发侧别、袖签侧别并推送结果回执
