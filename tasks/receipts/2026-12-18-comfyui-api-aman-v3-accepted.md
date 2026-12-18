# 接单回执与装前命令预报：本地 ComfyUI 安装实测 + Seedream/Kling API 调研 + 阿满 v3 排期

- **类型**：回执
- **任务名**：并行三线接单（E 盘 ComfyUI 4070 实测 / Seedream & Kling 生图 API 调研 / 阿满 v3 人物卡 15:56 排期）
- **结果（状态）**：已接单（已完成环境预检，正并行推进 API 调研、ComfyUI 安装与 15:56 定时排期）
- **任务卡确认**：
  - **任务名**：本地 ComfyUI 安装实测 + Seedream/Kling 生图 API 价格与充值调研 + 阿满 v3 人物卡排期
  - **预计完成时间**：
    - API 价格与充值调研回执：约 5–10 分钟（预计 14:20 前）
    - 本地 ComfyUI 安装 + 4070 出图速度与一致性实测：约 20–35 分钟（视模型下载网速，预计 14:45 前；若超 30 分钟按协议报卡点）
    - 阿满 v3 人物卡：今天 **15:56**（免费配额 15:54 重置后）自动触发首出
  - **执行范围**：
    1. 在 `E:\ComfyUI` 部署独立 Python 3.12 虚拟环境与官方 ComfyUI（RTX 4070 12GB / 驱动 610.88 / E 盘剩余 249.68 GB），下载开源测试模型并实测出图速度与一致性，不改动系统全局 Python、不触碰付费接口。
    2. 检索 Seedream（火山方舟 / 即梦官方）与 Kling（可灵 AI 开放平台官方）生图 API 定价、计费单位及充值方式，回执附官方链接。
    3. 记录阿满 v3 新方案（**一斜襟、一垂发、一袖签**，正式替代旧 v2），排定 15:56 先出人物卡 v3（`E:\tianliang-assets\aman\aman_character_sheet_v3.png`）。
- **任务 1 装前命令预报（即将执行）**：
  ```powershell
  # 1. 克隆官方 ComfyUI 仓库到 E:\ComfyUI
  git clone https://github.com/comfyanonymous/ComfyUI.git E:\ComfyUI

  # 2. 创建独立 Python 3.12 虚拟环境（不污染全局环境）
  python -m venv E:\ComfyUI\venv

  # 3. 安装支持 RTX 4070 的 PyTorch CUDA 版本（cu124 / cu128）及 ComfyUI 依赖
  E:\ComfyUI\venv\Scripts\python.exe -m pip install --upgrade pip
  E:\ComfyUI\venv\Scripts\python.exe -m pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu124
  E:\ComfyUI\venv\Scripts\python.exe -m pip install -r E:\ComfyUI\requirements.txt

  # 4. 下载开源轻量模型到 E:\ComfyUI\models\checkpoints\ 并以无头服务启动实测
  #    启动命令：E:\ComfyUI\venv\Scripts\python.exe E:\ComfyUI\main.py --listen 127.0.0.1 --port 8188
  #    通过本地 http://127.0.0.1:8188/prompt 接口提交多组测试工作流，记录单图耗时、显存占用及多图一致性结果
  ```
- **文件路径**：
  - 本接单与装前预报回执：`E:\ai-daily\tasks\receipts\2026-12-18-comfyui-api-aman-v3-accepted.md`
  - 后续预计产出：
    - `E:\ai-daily\tasks\receipts\2026-12-18-seedream-kling-api-pricing.md`（任务 2 调研回执）
    - `E:\ai-daily\tasks\receipts\2026-12-18-comfyui-e-drive-benchmark.md`（任务 1 安装与实测回执）
    - `E:\ComfyUI\`（本地 ComfyUI 安装目录及测试出图）
    - `E:\tianliang-assets\aman\aman_character_sheet_v3.png`（15:56 人物卡 v3）
- **未完成项**：
  - 任务 1：执行 ComfyUI 安装、模型下载与 4070 实测并提交回执
  - 任务 2：完成 Seedream & Kling 官方生图 API 价格与充值方式调研并提交回执
  - 任务 3：15:56 自动触发生成阿满 v3 人物卡（一斜襟、一垂发、一袖签）并提交回执
