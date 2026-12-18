# 任务回执：ComfyUI SDXL IP-Adapter 阿满 v3 三锚点锁图实测结果（0 元）

- **类型**：回执
- **任务名**：本地 `E:\ComfyUI` 安装 `ComfyUI_IPAdapter_plus` + 官方 SDXL 权重，以定稿母卡 `aman_character_sheet_v3.png` 实测 3 张 1024×1024 锁锚点能力
- **结果（状态）**：已完成（0 元成本，未覆盖现有 ComfyUI/venv/SDXL/Flux，未碰 Seedance/付费接口；**核心结论：SDXL IP-Adapter Plus 锁不住三锚点**）
- **是否触发人工拍板红线**：否

---

## 一、核心结论（直答）

- **锁不住。**
- SDXL（`animagine-xl-3.1`）+ `IP-Adapter Plus SDXL (weight=0.72)` 仅能锁住**大体画风与灰蓝/深棕主色调**；三大核心锚点漂移情况如下：
  1. **垂发侧别**：**3/3 全部丢失**（角色左耳前 / 观众右侧长垂发 0% 锁住）；
  2. **袖签侧别与形态**：**3/3 全部变形或左右错乱**（退化为红丝带、双片红羽或左右双袖同时长出红条，0% 锁住）；
  3. **右衽斜襟 (`/`)**：**2/3 翻转漂移**（仅图 2 保持右衽 `/`，图 1、图 3 均翻成左衽 `\`）；
  4. **构图过拟合**：3/3 均受白底站姿参考图牵制，未能按提示词展开奔跑/灶房/庙前全身大场景，且画面边缘均出现多余半身人物残影。

---

## 二、3 张实测数据与逐张目视核验（1024×1024，24 步，RTX 4070 12GB）

> 参考图来源：`E:\tianliang-assets\aman\aman_character_sheet_v3.png`（无损裁剪正面单人至 `E:\ComfyUI\input\aman_v3_front_ref.png`，未改动原母卡，未触碰 `candidate_r1`）

| 序号 | 输出路径 | 耗时 | 峰值显存 | 右衽斜襟 (`/`) | 垂发侧别（目标：角色左/观众右） | 袖签侧别（目标：角色左/观众右） | 动作/景别表现 |
| :---: | :--- | :---: | :---: | :--- | :--- | :--- | :--- |
| **1** | `E:\ComfyUI\output\ipadapter_aman_v3_01_closeup_smiling_00001_.png` | **19.17 s**（冷启） | 11,448 MiB | **漂移（左衽 `\`）** | **丢失** | 角色左袖（观众右）变形为两片红羽状物 | 僵硬站姿，右侧边缘多出半个人物 |
| **2** | `E:\ComfyUI\output\ipadapter_aman_v3_02_medium_running_00001_.png` | **10.38 s**（热缓） | 11,146 MiB | **正确（右衽 `/`）** | **丢失** | 角色左腰/左袖（观众右）退化为红绳结 | 未奔跑，左右边缘均多出半个人物 |
| **3** | `E:\ComfyUI\output\ipadapter_aman_v3_03_fullbody_temple_00001_.png` | **10.28 s**（热缓） | 11,146 MiB | **漂移（左衽 `\`）** | **丢失** | **左右双侧错乱**（角色左袖/观众右 与 角色右袖/观众左均长出红条） | 僵硬站姿，庙宇背景极简，右侧多出半个人物 |

---

## 三、已安装节点与官方权重清单（全部在 `E:\ComfyUI`，0 元开源）

- 节点：`E:\ComfyUI\custom_nodes\ComfyUI_IPAdapter_plus`（`https://github.com/cubiq/ComfyUI_IPAdapter_plus`，**GPL-3.0**）
- IP-Adapter 权重：`E:\ComfyUI\models\ipadapter\ip-adapter-plus_sdxl_vit-h.safetensors`（`h94/IP-Adapter`，**Apache 2.0**，`847,517,512` 字节）
- CLIP Vision：`E:\ComfyUI\models\clip_vision\CLIP-ViT-H-14-laion2B-s32B-b79K.safetensors`（`h94/IP-Adapter`，**Apache 2.0**，`2,528,373,448` 字节）

---

- **文件路径**：
  - 实测脚本与 JSON：`E:\ComfyUI\bench_ipadapter_aman_v3.py`、`E:\ComfyUI\bench_ipadapter_results.json`
  - 3 张实测图：`E:\ComfyUI\output\ipadapter_aman_v3_01~03_*_00001_.png`
  - 本结果回执：`E:\ai-daily\tasks\receipts\2026-12-18-comfyui-ipadapter-sdxl-done.md`
- **未完成项**：无（SDXL IP-Adapter 锁锚点实测已得出明确结论：锁不住，不建议用于生产级关键帧替代）
