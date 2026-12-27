# 任务回执：精简看盘全屏分时图标签修复与全屏日K验收

- **类型**：回执
- **任务名**：精简看盘（D:\juejin-kanpan）全屏分时图左右标签完整显示防压线修复 + 全屏日K验收
- **结果（状态）**：已完成
- **实扣费用**：0 元（仅修改 `D:\juejin-kanpan\kanpan.html`，不装新软件，Key 与密码不进文件/截图，公开只读与四卡一排/Esc 退出不回归）
- **两张验收截图路径**：
  - 蜂助手全屏分时大图：`tasks/receipts/2026-12-27-kanpan-full-fix.png`
  - 蜂助手全屏日K大图：`tasks/receipts/2026-12-27-kanpan-full-k.png`
- **修复与优化细节**：
  1. **全屏分时图宽屏画布与标签避让**：
     - 为 `renderIntradayChart(lineInfo, item, isFullscreen)` 新增全屏宽屏专属画布（`viewBox="0 0 920 260"`、`padR=225`），替代原窄卡 `340×146` 画布。
     - **右侧完整全称不截断**：右侧直接展示完整标的与板块全称（如 `东数西算(算力) -3.59%`、`蜂助手 -3.65%`），不再截断为「股/板」；右侧标签彼此强制保持 `≥22px` 垂直间距，并与顶/底刻度（`+0.91%` / `-4.56%`）安全错开，休市单点与盘中多点均成立。
     - **左侧线上标签不压线不重叠**：双线贴近时高线文字自动置于高线上方（留 `12px` 呼吸空隙）、低线文字自动置于低线下方（留 `20px` 呼吸空隙），彻底解决左侧两行标签压在虚线上的问题；`0%轴` 标签亦上移 `8px` 不压轴线。
  2. **全屏日K大图宽屏优化与验收**：
     - 为 `renderDailyKlineChart(lineInfo, isFullscreen)` 新增全屏宽屏专属画布（`viewBox="0 0 920 260"`、`padR=155`、去掉拉伸变形的 `preserveAspectRatio="none"`），放大蜡烛实体宽度并加大右侧三线标签间距至 `≥18px`。
     - 全屏内直接点击「日K」按钮切换，实测近 60 交易日红涨绿跌 K 线与右侧 `压力 40.50` / `支撑 22.66` / `止损 22.43` 清晰错开无重叠，控制台 `0` JS 报错。
- **回归确认**：四卡一排（普通视图仍沿用紧凑窄卡参数）、`Esc` 退出全屏、公开只读模式与手机端适配均无回归破坏。
- **文件路径（本次改动清单）**：
  - 修改：`D:\juejin-kanpan\kanpan.html`（`renderIntradayChart` 与 `renderDailyKlineChart` 支持 `isFullscreen` 宽屏专属尺寸、全称右侧标签与防压线防重叠避让算法）
  - 验收截图：`tasks/receipts/2026-12-27-kanpan-full-fix.png`、`tasks/receipts/2026-12-27-kanpan-full-k.png`
  - 完成回执：`tasks/receipts/2026-12-27-kanpan-full-fix-done.md`
- **未完成项**：无
