# 任务回执：蜂助手涨跌颜色反了立刻修 2026-12-29

- **类型**：回执
- **任务名**：蜂助手涨跌颜色反了立刻修 2026-12-29
- **结果（状态）**：已完成
- **实扣费用**：0 元
- **验收截图**：`tasks/receipts/2026-12-29-kanpan-color.png`

---

## 一、根因定位（四卡全查结论）

1. **前端颜色与符号无反转**：已核对 `D:\juejin-kanpan\kanpan.html`，`dirClass(pct)` 严格遵循 A 股口径（`pct > 0` 为 `.up` 红色 `#f43f5e`，`pct < 0` 为 `.down` 绿色 `#22c55e`，`0` 为 `.flat`），价格与涨跌幅均绑定同一 `item.pct_change`，前端无颜色取反 bug。
2. **真正根因（后端跨交易日未刷新昨收 `pre_close`）**：
   - `D:\juejin-kanpan\juejin_quote_server.py` 仅在进程启动 `init()` 时调用过一次 `gm.api.get_instruments()` 缓存 `_COL_STATE["prev_closes"]` 和 60 日线/分时数据。
   - 因看门狗保活使服务从 `2026-12-28 20:42` 持续常驻跨夜至 `2026-12-29` 开盘，今日开盘后 `on_tick()` 虽收到 `2026-12-29` 实时价，但**四张卡片全部沿用了前一日（12-28 当天的 `pre_close`，即 12-25 收盘价）作为昨收基准**，导致四卡涨跌幅全部失真，且蜂助手直接变号反色：

| 卡片 | 09:38 实时价 | 错误旧昨收（12-25 收盘） | 真实昨收（12-28 收盘） | 修复前显示 | 修复后实测（与东财一致） |
| --- | --- | --- | --- | --- | --- |
| 上证指数 `SHSE.000001` | `3557.98` | `3557.74` ❌ | `3553.67` ✅ | `+0.01%`（失真） | `+0.07%`（09:40 价 `3556.14`，红） |
| 蜂助手 `SZSE.301382` | `24.30` | **`24.32` ❌** | **`23.90` ✅** | **`-0.08%` 绿 ❌（颜色反了）** | **`+1.42%`（09:40 价 `24.24`，红 ✅）** |
| 创业黑马 `SZSE.300688` | `31.02` | `30.22` ❌ | `30.14` ✅ | `+2.65%`（失真） | `+2.62%`（09:40 价 `30.93`，红） |
| 中电鑫龙 `SZSE.002298` | `7.13` | `7.07` ❌ | `7.10` ✅ | `+0.85%`（失真） | `+0.56%`（09:40 价 `7.14`，红） |

---

## 二、修复内容（仅改动 `D:\juejin-kanpan`）

- 修改 `D:\juejin-kanpan\juejin_quote_server.py`：
  1. 在 `_COL_STATE` 增加 `prev_closes_date` 与 `last_meta_refresh_ts` 状态追踪。
  2. 新增 `_refresh_daily_metadata_if_needed(quote_dt, force=False)`：在 `_col_update_quote()` 收到新交易日（`quote_dt` 日期与 `prev_closes_date` 不同）的首笔行情时，自动重新调用 `get_instruments()` 刷新四卡 `pre_close`（并校验 `trade_date` 与当日匹配），同步刷新 60 日线/当日分时缓存并重算已缓存报价的 `pct_change`，彻底根治 24 小时常驻跨日昨收过期问题。
  3. 通过 `py_compile` 语法校验并重启服务，实时交叉比对东方财富 `push2.eastmoney.com` 行情，四卡昨收、实时价、涨跌幅符号及红绿颜色 100% 一致。

![四卡价格涨跌颜色对照验收截图](2026-12-29-kanpan-color.png)

---

## 三、文件路径

- `D:\juejin-kanpan\juejin_quote_server.py`
- `tasks/receipts/2026-12-29-kanpan-color-accept.md`
- `tasks/receipts/2026-12-29-kanpan-color-done.md`
- `tasks/receipts/2026-12-29-kanpan-color.png`

- **未完成项**：无
