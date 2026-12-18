# 装前回执：本地 ComfyUI（E 盘）安装命令与模型大小清单（RTX 4070 12GB，0 元）

- **类型**：回执
- **任务名**：在 E 盘安装本地 ComfyUI 并以 RTX 4070 实测 SDXL / Flux 出图速度与人物一致性（装前报备）
- **结果（状态）**：装前方案已核实并同步启动独立会话安装（0 元开源，无付费项）
- **本机前置环境核查**：
  - 显卡：`NVIDIA GeForce RTX 4070`（12GB VRAM）
  - Python：`3.12.10`；Git：`2.54.0.windows.1`
  - E 盘剩余空间：`236.9 GB`
  - 网络连通性：`github.com`（HTTP 200）、`hf-mirror.com`（HTTP 200）

## 一、拟执行安装命令清单（全部限定在 `E:\ComfyUI`，不污染系统盘）

```powershell
# 1. 克隆官方 ComfyUI 至 E:\ComfyUI
git clone https://github.com/comfyanonymous/ComfyUI.git E:\ComfyUI

# 2. 创建独立 Python 3.12 虚拟环境
python -m venv E:\ComfyUI\venv

# 3. 安装 PyTorch CUDA 12.4（适配 RTX 4070）与 ComfyUI 依赖
E:\ComfyUI\venv\Scripts\python.exe -m pip install --upgrade pip
E:\ComfyUI\venv\Scripts\python.exe -m pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu124
E:\ComfyUI\venv\Scripts\python.exe -m pip install -r E:\ComfyUI\requirements.txt

# 4. 启动本地 ComfyUI 服务（仅本机 127.0.0.1:8188）
E:\ComfyUI\venv\Scripts\python.exe E:\ComfyUI\main.py --listen 127.0.0.1 --port 8188
```

## 二、拟下载免费开源模型与磁盘大小清单（通过 `hf-mirror.com` 下载）

| 路线 | 模型文件 | 存放路径 | 预计大小 | 用途说明 |
| --- | --- | --- | --- | --- |
| **基础环境** | ComfyUI 源码 + PyTorch CUDA 12.4 venv | `E:\ComfyUI\` | ~6.5 GB | 本地推理引擎与依赖 |
| **SDXL 路线（主力首测）** | `animagine-xl-3.1.safetensors`（开源动漫/手绘 SDXL） | `E:\ComfyUI\models\checkpoints\` | ~6.46 GB | 适配吉卜力低饱和手绘风格，4070 12GB 高速出图 |
| **Flux 路线（对照实测）** | `flux1-schnell-fp8.safetensors`（单文件 FP8 量化，Apache 2.0 开源免费） | `E:\ComfyUI\models\checkpoints\` | ~11.9 GB（或 `flux1-schnell` 分体 FP8 约 11.9GB + `ae.safetensors` 0.33GB + `clip_l` 0.25GB + `t5xxl_fp8` 4.9GB，优先选用一体化 `flux1-schnell-fp8.safetensors` ~17.2GB 一步到位） | 4 步极速出图，测试 4070 12GB 跑 Flux 速度与质感 |
| **合计预估** | 全套环境 + SDXL + Flux FP8 | `E:\ComfyUI\` | **约 25–30 GB** | 仅占 E 盘剩余空间的 ~12%，全程 **0 元** |

## 三、实测验证计划
1. 先跑通 **SDXL（Animagine XL 3.1）**：记录 1024×1024 文生图单张耗时与显存占用，并以 `E:\tianliang-assets\aman\aman_character_sheet_v3_candidate_r1.png` 裁剪图/提示词做多图人物一致性对比实测。
2. 再跑通 **Flux（FLUX.1-schnell FP8）**：记录 1024×1024（4 steps）单张耗时、显存占用与手绘风格/一致性表现。
3. 所有实测输出图保存至 `E:\tianliang-assets\comfyui-bench\`，完成后写入实测回执并 `git push`。

- **文件路径**：
  - 本装前回执：`E:\ai-daily\tasks\receipts\2026-12-18-comfyui-e-drive-preinstall.md`
  - 目标安装目录：`E:\ComfyUI`
- **未完成项**：
  - 独立会话正在执行 `E:\ComfyUI` 安装、模型下载与 RTX 4070 实测（完成后补交实测回执）。
