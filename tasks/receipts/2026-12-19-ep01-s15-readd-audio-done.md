# 任务回执：EP01 Test 2（S15）成片补合 #26–#29 音轨完成并 ffprobe 验轨通过（0 元）

- **类型**：回执
- **任务名**：修复 `ep01_S15_L3_4cuts_kling30_voiced.mp4` 无音轨问题，使用 107 句锁定语音 `#26`–`#29` 按 4 刀时间轴落点重新合声，并经 `ffprobe` 与 4 段 `volumedetect` 验证音轨存在且非静音后推送仓库
- **结果（状态）**：已完成（**实扣 ¥0、0 灵感值；仓库版与本机母版均已补全 48kHz 立体声 AAC 音轨并通过 `ffprobe` + 4 刀分段人声电平实测；批量继续冻结，交 Muse 带声审片**）
- **文件路径**：
  - **已更新仓库审片带声成片（1.85 MB）**：`tasks/ep01_test2_s15_review/ep01_S15_L3_4cuts_kling30_voiced.mp4`
  - **已更新本机无损带声母版（3.20 MB）**：`E:\tianliang-assets\ep01\verify_test2_s15\ep01_S15_L3_4cuts_kling30_voiced.mp4`
  - **独立 8s 混音 WAV 轨（本机留档）**：`E:\tianliang-assets\ep01\verify_test2_s15\ep01_S15_mix_8s.wav`
  - **接单回执**：`tasks/receipts/2026-12-19-ep01-s15-readd-audio-accept.md`
  - **本完成回执**：`tasks/receipts/2026-12-19-ep01-s15-readd-audio-done.md`
- **未完成项**：待 Muse 带声复核 `ep01_S15_L3_4cuts_kling30_voiced.mp4` 口型容差与 4 刀节奏；批量继续冻结。

---

## 一、故障根因排查

- 原先 `pack_test2_s15.py` 将单声道 mp3 直接在单条 `filter_complex` 中先做 `adelay=...|...` 再与视频 `concat` 共用 `-shortest` 混封，导致本机母版 AAC 轨异常截断至 `0.029s`（报 `Cannot calculate dts entry length`），二次 `-c:a copy` 压制仓库版时音轨被丢弃。
- **修复方案**：先将 4 条单声道 mp3 显式统一重采样为 `48000 Hz / stereo` 并独立混成干净的 8.00s PCM WAV（`ep01_S15_mix_8s.wav`），再与 4 刀纯视频流直接封装并各自直编 AAC + `+faststart`，彻底杜绝截断与丢轨。

---

## 二、4 刀语音落点对照（107 句锁定版 `ep01_v4_912_107lines\lines\`）

| 刀次 | 画面时段 | 物理素材 | 语音文件 | 裁剪与落点（1.0x 原速） | 仓库版 `volumedetect` 实测 |
| :---: | :---: | :---: | :--- | :--- | :--- |
| **Cut 1** | `0.00–2.40s` | `P1_母 [0.00–2.40s]` | `026_母亲.mp3` | `0.06–2.55s` 置于 `0.05s`（尾 `0.14s` L-Cut 入 Cut 2） | mean `-22.8 dB` / max `-7.8 dB` |
| **Cut 2** | `2.40–4.20s` | `P2_满 [0.00–1.80s]` | `027_阿满.mp3` | `0.10–1.68s` 置于 `2.55s`（止于 `4.13s`） | mean `-23.6 dB` / max `-8.8 dB` |
| **Cut 3** | `4.20–5.84s` | `P1_母 [2.40–4.04s]` | `028_母亲.mp3` | `0.00–1.68s` 置于 `4.20s`（尾 `0.04s` L-Cut 入 Cut 4） | mean `-23.9 dB` / max `-8.4 dB` |
| **Cut 4** | `5.84–8.00s` | `P2_满 [1.80–3.96s]` | `029_阿满.mp3` | `0.12–1.52s` 置于 `6.05s`（`7.45–8.00s` 留余韵） | mean `-26.0 dB` / max `-10.6 dB` |

---

## 三、`ffprobe` 实测验轨结果

- **仓库审片版 `tasks/ep01_test2_s15_review/ep01_S15_L3_4cuts_kling30_voiced.mp4`**（`1,943,950 bytes` / `1.85 MB`，零警告）：
  - `Stream #0`：`h264`，`1280×720`，`24 fps`，`8.000000s`，`1790.6 kbps`
  - `Stream #1`：`aac`，`48000 Hz`，`2 channels (stereo)`，`7.950000s`，`146.9 kbps`
- **本机无损母版 `E:\tianliang-assets\ep01\verify_test2_s15\ep01_S15_L3_4cuts_kling30_voiced.mp4`**（`3,360,528 bytes` / `3.20 MB`，零警告）：
  - `Stream #0`：`h264`，`8.041667s`，`3161.8 kbps`
  - `Stream #1`：`aac`，`48000 Hz`，`2 channels (stereo)`，`7.950000s`，`176.0 kbps`
- **实扣确认**：本次操作纯本地 `ffmpeg` 重混与封装，**现金 ¥0、灵感值 0**（可灵余 `32` 灵感值不变）。
