# 任务回执：精简看盘折叠展开区自动缩回修复

- **类型**：回执
- **任务名**：精简看盘（D:\juejin-kanpan）折叠展开区与分时/日K状态持久化防自动缩回
- **结果（状态）**：已完成
- **实扣费用**：0 元（仅修改 `D:\juejin-kanpan\kanpan.html`，不装新软件，Key 与密码不进文件/截图/日志）
- **验收截图路径**：
  - `tasks/receipts/2026-12-27-kanpan-fold.png`
- **根因与修复方案**：
  - **根因**：页面每 `1.5s` 轮询调用 `renderAllOnline` 重新生成 `cardsEl.innerHTML`，新建 `<details class="card-fold">` 默认不含 `open` 属性，导致用户点开的「展开历史概率与均线」在下次刷新时被重置缩回。
  - **修复**：
    1. 将每张卡的折叠展开状态（`cardFoldOpen`）与分时/日K切换状态（`cardViewMode`）统一持久化到内存对象 + `localStorage`（`kanpan_ui_state_v1`）。
    2. 为 `<details class="card-fold">` 绑定 `data-fold-sym` 与 `ontoggle="onCardFoldToggle(...)"`，展开时文案同步切换为「收起历史概率与均线 ▴」，且在每次 `renderAllOnline` 重渲染前先回读当前 DOM 真实展开状态做兜底同步，重渲染时自动恢复 `open` 属性。
- **验收结果（超两个刷新周期实测）**：
  - 展开「蜂助手」与「创业黑马」的「展开历史概率与均线」后，原地等待 **4.5 秒（3 个 1.5s 刷新周期）**，两张卡均稳稳保持展开状态不缩回。
  - 切换「中电鑫龙」至「日K」并等待 **3.5 秒（> 2 个刷新周期）**，「日K」状态不重置，且「蜂助手」「创业黑马」折叠区依然保持展开。
  - 浏览器控制台 `0` JS 报错，网络请求无失败。
- **文件路径（本次改动清单）**：
  - 修改：`D:\juejin-kanpan\kanpan.html`（新增 `loadUiState` / `saveUiState` / `onCardFoldToggle`，持久化所有折叠区展开状态与分时/日K视图模式）
  - 验收截图：`tasks/receipts/2026-12-27-kanpan-fold.png`
  - 完成回执：`tasks/receipts/2026-12-27-kanpan-fold-done.md`
- **未完成项**：无
