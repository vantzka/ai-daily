# 完成回执：本地 ComfyUI（E 盘）安装与 RTX 4070 SDXL/Flux 实测

- **类型**：回执
- **任务名**：在 E 盘安装本地 ComfyUI 并以 RTX 4070 实测 SDXL / Flux 出图速度与人物一致性
- **结果（状态）**：已完成（SDXL 与 Flux 两条路线均完成 1024×1024 真实 API 出图与目视评估；全程 0 元开源免费）
- **费用消耗**：0 元

## 一、安装环境与已就绪模型
- **安装目录**：`E:\ComfyUI`（ComfyUI `0.49.0`，独立 venv：`E:\ComfyUI\venv`）
- **运行栈**：Python `3.12.10` / PyTorch `2.11.0+cu128`（CUDA `12.8`） / `NVIDIA GeForce RTX 4070`（12282 MiB）
- **已下载免费开源模型**（`E:\ComfyUI\models\checkpoints\`）：
  1. `animagine-xl-3.1.safetensors`：`6,938,325,776 bytes`（~6.46 GiB）
  2. `flux1-schnell-fp8.safetensors`：`17,236,328,572 bytes`（~16.05 GiB / 17.2 GB）
- **启动命令（实测完已停服释放显存，随时可拉起）**：
  `E:\ComfyUI\venv\Scripts\python.exe E:\ComfyUI\main.py --listen 127.0.0.1 --port 8188`

## 二、RTX 4070（12GB）精确性能实测（1024×1024 API 端到端）

| 路线 & 模型 | 实测项 | 参数 | 精确耗时 | 峰值显存 | 输出路径 |
| --- | --- | --- | --- | --- | --- |
| SDXL (`animagine-xl-3.1`) | 冷启动 txt2img | 1024×1024, 28 steps, DPM++ 2M Karras, CFG 7.0 | 33.73 s | 11,279 MB | `E:\tianliang-assets\comfyui-bench\sdxl_aman_seed1.png` |
| SDXL (`animagine-xl-3.1`) | 热启动 txt2img（同 seed 换动作） | 同上 | **15.56 s/张** | 11,522 MB | `E:\tianliang-assets\comfyui-bench\sdxl_aman_sameseed_action.png` |
| SDXL (`animagine-xl-3.1`) | img2img 一致性 | 1024×1024, denoise=0.60, 28 steps | **17.18 s/张** | 11,084 MB | `E:\tianliang-assets\comfyui-bench\sdxl_aman_consistency_2.png` |
| Flux (`flux1-schnell-fp8`) | 冷启动 txt2img | 1024×1024, 4 steps, Euler Simple, CFG 1.0 | 14.63 s | 11,389 MB | `E:\tianliang-assets\comfyui-bench\flux_aman_1.png` |
| Flux (`flux1-schnell-fp8`) | 热启动 txt2img（同 seed 换表情） | 同上 | **12.47 s/张** | 11,781 MB | `E:\tianliang-assets\comfyui-bench\flux_aman_2.png` |

## 三、人物一致性与画质客观评估
- **SDXL（Animagine XL 3.1）**：吉卜力低饱和暖调水彩纸感极强；纯 txt2img 同 seed 换动作时脸部较稳但服装有漂移，img2img（denoise=0.60）保脸极稳但动作变化受底图约束；需叠加 IP-Adapter / LoRA 才可锁死多镜严格一致性。
- **Flux.1 Schnell FP8**：12.47 秒/张极快且 12GB 显存零 OOM；中式宽斜襟结构理解强，同 seed 表情切换人物与服装一致性高；画风偏扁平赛璐璐、水彩手绘韵味略逊于 SDXL，且偶发小细节漏画或伪汉字。
- **推荐混合管线**：**内置免费 Nano Banana 2 出核心定妆母图与含精准中文签文的关键帧** + **本地 ComfyUI（RTX 4070，0 元无限量、12–16 秒/张）承接批量草图、扩图、背景/分镜重绘与后续 LoRA/ControlNet 控图**。

## 四、文件路径
- `E:\ComfyUI\`（安装根目录）
- `E:\tianliang-assets\comfyui-bench\sdxl_aman_seed1.png`
- `E:\tianliang-assets\comfyui-bench\sdxl_aman_sameseed_action.png`
- `E:\tianliang-assets\comfyui-bench\sdxl_aman_consistency_2.png`
- `E:\tianliang-assets\comfyui-bench\flux_aman_1.png`
- `E:\tianliang-assets\comfyui-bench\flux_aman_2.png`
- `E:\tianliang-assets\comfyui-bench\sdxl_results.json`
- `E:\tianliang-assets\comfyui-bench\flux_results.json`
- `E:\ai-daily\tasks\receipts\2026-12-18-comfyui-e-drive-benchmark.md`
- **未完成项**：无
