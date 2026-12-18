# 任务回执：Muse 16:24 续派 0 元核查结果（阿满 candidate_r1 侧向核对 + ComfyUI 完好性 + Flux 官方大小许可）

- **类型**：回执
- **任务名**：核查阿满 `candidate_r1` 与现有 v3 母卡的观众侧/角色侧差异、验证 `E:\ComfyUI` 环境完好性及核实 Flux 官方文件大小与许可（0 元纯核查）
- **结果（状态）**：已完成（全程 0 元只读核查，未重装覆盖 ComfyUI、未发起新下载、未重出表情/动作表）
- **是否触发人工拍板红线**：否

---

## 一、阿满 `candidate_r1` vs 现有定稿母卡 `aman_character_sheet_v3.png` 逐项侧向核对

1. **右衽确认与状态记录**：
   - 认可传统中式**右衽（正面观众视角：右上→左下 `/`）**，不再为左衽试错烧配额；
   - `candidate_r1` 暂不定稿、不覆盖现有 `aman_character_sheet_v3.png`，等用户验图决定；
   - `candidate_r1` 的**三针小红线**当前画在角色左侧（观众右侧）衣摆侧开衩处、并非斜襟末端，已记为待修项（等用户认可整体后再决定是否修）；
   - 表情九宫格 v3 与动作表 v3 均已成套齐备，**绝不重出**。
2. **观众侧 vs 角色侧对照表（经 `read_file` 亲自目视核对）**：

| 锚点 | 现有定稿母卡 `aman_character_sheet_v3.png`（全 13 镜已采用） | 候选稿 `aman_character_sheet_v3_candidate_r1.png` | 两者是否同侧 |
| :--- | :--- | :--- | :---: |
| **斜襟方向** | 传统右衽（正面画面右上→左下 `/`） | 传统右衽（正面画面右上→左下 `/`） | **同侧** |
| **袖签位置** | **角色左袖**（正面位于**观众右侧**） | **角色右袖**（正面位于**观众左侧**；标志大笑图亦举在角色右手/观众左侧） | **不同侧（相反）** |
| **垂发位置** | **角色左侧**左耳前长垂发（正面位于**观众右侧**，垂至下颌旁） | 额前偏中右短垂发到眉（**角色左侧 / 观众右侧**）；另头顶靛蓝布条发揪亦在**角色左侧 / 观众右侧** | 垂发偏同侧但形态不同（耳前长垂 vs 额前短垂） |

---

## 二、`E:\ComfyUI` 现有环境完好性与 Flux 官方规格核实

1. **现有 `E:\ComfyUI` 环境 100% 完好、未被覆盖**：
   - 虚拟环境：`E:\ComfyUI\venv\Scripts\python.exe` 完好（`torch 2.11.0+cu128`，`cuda: True`）；
   - SDXL 模型：`E:\ComfyUI\models\checkpoints\animagine-xl-3.1.safetensors` 完好（**6.462 GiB**）；
   - 实测记录：`E:\ComfyUI\bench_4070_results.json` 完好（6 组记录完整，1024×1024 20 步热缓存 **6.87 s/张**）。
2. **Flux 官方文件大小与许可核实（澄清 11.9 GB vs 17.2 GB 矛盾）**：
   - **官方来源与精确大小**（2026-12-18 16:28 对 HuggingFace 官方链接执行 0 字节 `HEAD` 实测）：
     - 文件：`https://huggingface.co/Comfy-Org/flux1-schnell/resolve/main/flux1-schnell-fp8.safetensors`
     - 精确体积：**`17,236,328,572` 字节 = `17.24 GB`（十进制） / `16.053 GiB`（二进制）**（一体化打包：含 FP8 DiT + CLIP-L + T5-XXL FP8 + VAE）。
     - *矛盾来源说明*：前份装前回执中出现的 `~11.9 GB` 是**仅纯 DiT/UNet 权重（不含文本编码器与 VAE）**的分体体积，与一体化单文件 `17.24 GB` 并非同一封装。
   - **官方许可核实**：
     - `black-forest-labs/FLUX.1-schnell`（含 Comfy-Org FP8 版）：**Apache 2.0 开源许可（允许商用）**；
     - `black-forest-labs/FLUX.1-dev`：自定义 **Non-Commercial（非商用许可）**。
   - **本机磁盘现状如实汇报**：本会话未发起任何 Flux 下载；核查目录时发现另一并行会话此前已在向 `E:\ComfyUI\models\checkpoints\flux1-schnell-fp8.safetensors` 写入（核查瞬间已达 `15.94 GB / 17.24 GB`），本会话未干涉该文件、未改动现有 venv 与 SDXL 模型，等 Muse 统一调度指示。

---

- **文件路径**：
  - 本核查结果回执：`E:\ai-daily\tasks\receipts\2026-12-18-muse-1619-audit-done.md`
  - 核对文件：`E:\tianliang-assets\aman\aman_character_sheet_v3.png`、`E:\tianliang-assets\aman\aman_character_sheet_v3_candidate_r1.png`、`E:\ComfyUI\bench_4070_results.json`
- **未完成项**：无（本轮 0 元核查已完成，等待 Muse 与用户指示）
