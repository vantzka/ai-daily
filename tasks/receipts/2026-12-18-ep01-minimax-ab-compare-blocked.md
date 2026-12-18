# 任务卡点：MiniMax 账户余额不足（1008 insufficient balance）

- **类型**：卡点
- **任务名**：使用 E 盘 MiniMax 密钥生成第 1 集同句配音对比样本（与豆包语音合成 2.0 做 AB 对比）
- **结果（状态）**：已阻塞（待用户拍板是否充值）
- **文件路径**：
  - 密钥位置（仅本地读取，未入库）：`E:\MiniMax.txt.txt`
  - 已备好同句对比脚本：`C:\Users\Administrator\.gemini\antigravity\brain\4fc8ed3b-d7ca-47af-a68e-1255840464b2\scratch\gen_minimax_ab_compare.py`
  - 预定输出目录（暂无文件）：`E:\tianliang-assets\ep01\voice_pro\minimax_ab_compare\`
- **未完成项**：MiniMax 5 条同句对比样本（成年旁白、阿满聪明男童/可爱男童、石头率真弟弟、母亲热心大婶）尚未生成

## 卡点详情（实测结果，本次扣费 ¥0）

1. **鉴权与接口已通**：使用 `E:\MiniMax.txt.txt` 调用国内官方端点 `https://api.minimaxi.com/v1/get_voice` 返回 `status_code: 0 (success)`，成功拉取 327 个官方系统音色。
2. **合成接口返回余额不足**：调用 `https://api.minimaxi.com/v1/t2a_v2`（模型 `speech-2.6-hd`）全部返回：
   - `status_code: 1008`
   - `status_msg: "insufficient balance"`
3. **涉及人工拍板红线（花钱）**：充值属于付费操作，已按规范立即停止、未做重试。

## 后续可选方案（待用户拍板）

- **方案 A**：用户在 MiniMax 开放平台小额充值后告知我，我可直接运行已备好的对比脚本一键出齐 5 条同句 AB 对比样本（共 174 字，成本极低）。
- **方案 B**：不额外充值 MiniMax，直接沿用已打通且已生成全套样本的豆包语音合成 2.0 音色完成第 1 集全角色混音成片。
