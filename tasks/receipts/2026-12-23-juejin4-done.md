# 完成回执：掘金行情接入精简看盘页最小可用版（接看盘页第 2 步）

- **类型**：回执
- **任务名**：补齐 /quotes 扩展字段、开发精简看盘页 kanpan.html（含新鲜度灯与腾讯备用源）、托管 /kanpan 并完成 2 分钟盘中实测与断连/恢复验证
- **结果（状态）**：已完成
- **完成时间**：2026-12-23 10:22 (+08:00)
- **实扣费用**：0 元（仅订阅行情、不开通交易、不绑卡、不自动下单、未装 C 盘；Token 仅存本机 `D:\juejin-kanpan\.gm_token`，未写入聊天/仓库/回执）

## 1. `gm` Tick 字段实测核验与 `/quotes` 新字段样例

- **字段实测结论**：
  - `gm` Tick（`current()` / `on_tick()`）实测包含：`price`、`open`、`high`、`low`、`cum_volume`、`cum_amount`、`created_at`（**Tick 本身不含昨收 `pre_close`**）。
  - 昨收 `prev_close` 通过掘金官方元数据接口 `gm.api.get_instruments(symbols=..., df=False)` 启动时一次性获取真实 `pre_close`（实测 `SHSE.000001 = 3603.0574`、`SZSE.301382 = 25.65`，与 2026-12-22 收盘价完全一致），并据此实时计算 `pct_change = round((price - prev_close) / prev_close * 100, 2)`。

### `GET http://127.0.0.1:18765/quotes` 实际返回样例
```json
[
  {
    "symbol": "SHSE.000001",
    "name": "上证指数",
    "price": 3605.645,
    "prev_close": 3603.0574,
    "pct_change": 0.07,
    "open": 3592.7449,
    "high": 3606.5027,
    "low": 3591.4434,
    "cum_volume": 13408063100,
    "cum_amount": 206174243866.0,
    "quote_time": "2026-12-23T10:17:06.042+08:00",
    "recv_time": "2026-12-23T10:17:06.060+08:00",
    "lag_seconds": 0.018,
    "source": "juejin"
  },
  {
    "symbol": "SZSE.301382",
    "name": "蜂助手",
    "price": 25.8,
    "prev_close": 25.65,
    "pct_change": 0.58,
    "open": 25.45,
    "high": 25.87,
    "low": 25.35,
    "cum_volume": 1095388,
    "cum_amount": 28014763.84,
    "quote_time": "2026-12-23T10:17:03.000+08:00",
    "recv_time": "2026-12-23T10:17:04.618+08:00",
    "lag_seconds": 1.619,
    "source": "juejin"
  }
]
```

## 2. `kanpan.html` 与一键启动方式

- **精简看盘页**：`D:\juejin-kanpan\kanpan.html`，由 `juejin_quote_server.py` 托管在 `GET http://127.0.0.1:18765/kanpan`（仅绑定 `127.0.0.1`）。
  - 精简深色主题、大字卡片，仅展示上证指数与蜂助手两张核心卡（最新价、涨跌幅、行情时间、lag、距今新鲜度、昨收/今开/最高/最低、来源标签），未加 K 线与信号灯。
  - 每 `1.5s` 轮询 `/quotes` 与 `/health`，三态新鲜度灯：
    - **绿灯**：`quote_time` 距今 ≤ 10 秒（`正常 · 掘金实时`）
    - **黄灯**：`quote_time` 距今 > 10 秒（显示具体过期秒数）
    - **红灯**：`fetch` 失败（弹出红色横幅提示先双击 `D:\juejin-kanpan\start_quote_server.bat`，上证自动切 `https://qt.gtimg.cn/q=sh000001` 并明确标注 `来源：腾讯备用`，蜂助手标注 `本地接口已断开`，绝不与掘金混标）
- **一键启动**：双击 `D:\juejin-kanpan\start_quote_server.bat`（启动本地服务并在 3 秒后自动打开浏览器访问 `http://127.0.0.1:18765/kanpan`）。

## 3. 盘中 2 分钟连续实测（2026-12-23 10:17:02 ~ 10:19:07）

- **运行时长**：`125.1` 秒（总运行 `143.1` 秒，累计 `90` 条实时 Tick），`GET /kanpan` HTTP `200`，轮询错误 **`0` 次**。

| 标的 | 名称 | 2 分钟更新帧数 | 刷新间隔中位 (秒) | lag 最小 (秒) | lag 中位 (秒) | lag 最大 (秒) |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| `SHSE.000001` | 上证指数 | **47** | `2.999` | `0.011` | **`0.018`** | `0.032` |
| `SZSE.301382` | 蜂助手 | **36** | `3.013` | `1.560` | **`1.643`** | `1.807` |

- **页面实测同步性**：浏览器 `/kanpan` 实测 `10:17:19`（Tick 19，上证 `3606.45 +0.09%` / lag `0.020s`，蜂助手 `25.80 +0.58%` / lag `1.600s`）-> `10:17:25`（Tick 23，上证 `3605.83 +0.08%` / lag `0.016s`，蜂助手 `25.80 +0.58%` / lag `1.622s`），两卡随 3 秒帧实时刷新，lag 与 `/quotes` 完全一致。
- 完整 2 分钟原始报告已存本机：`D:\juejin-kanpan\data\kanpan_2min_report.json`。

## 4. 断开与恢复验证（全程未刷新页面）

1. **停服验证（断开态）**：停止 `127.0.0.1:18765` 服务后约 3 秒内，页面自动切换为：
   - 顶部**红灯**：`本地接口已断开（红灯）`
   - 红色提示横幅：`无法连接掘金本地接口 http://127.0.0.1:18765 ：请先双击 D:\juejin-kanpan\start_quote_server.bat 启动服务（上证指数已自动切换为「腾讯备用」源，绝不与掘金混标）。`
   - 上证指数自动切换橙色边框与 `来源：腾讯备用` 标签，并持续刷新（实测 `10:19:53` `3604.78 +0.05%` -> `10:20:08` `3604.56 +0.04%`）；蜂助手显示红色 `本地接口已断开` 标签。
2. **重启恢复（回绿态）**：重新启动 `juejin_quote_server.py` 后，原页面无需刷新即自动回绿：
   - 顶部恢复**绿灯**：`正常 · 掘金实时 (2只 · 新鲜)`，红色横幅自动消失
   - 两卡自动切回 `来源：juejin`（实测 `10:20:55` 累计 Tick `12`：上证 `3604.82 +0.05%` / lag `0.026s`，蜂助手 `25.74 +0.35%` / lag `1.633s`）
   - 当前本地服务保持在线运行。

## 5. 两张实测截图路径

1. **正常态（绿灯 + 掘金实时）**：`tasks/receipts/2026-12-23-juejin4-normal.png`
2. **断开态（红灯 + 启服提示 + 上证腾讯备用）**：`tasks/receipts/2026-12-23-juejin4-disconnected.png`

![精简看盘页正常态](./2026-12-23-juejin4-normal.png)
![精简看盘页断开态与腾讯备用源](./2026-12-23-juejin4-disconnected.png)

## 6. 文件路径

- 本完成回执：`E:\ai-daily\tasks\receipts\2026-12-23-juejin4-done.md`
- 本轮接单回执：`E:\ai-daily\tasks\receipts\2026-12-23-juejin4-accept.md`
- 两张实测截图：`E:\ai-daily\tasks\receipts\2026-12-23-juejin4-normal.png`、`E:\ai-daily\tasks\receipts\2026-12-23-juejin4-disconnected.png`
- 本地看盘与服务文件：`D:\juejin-kanpan\kanpan.html`、`D:\juejin-kanpan\juejin_quote_server.py`、`D:\juejin-kanpan\start_quote_server.bat`、`D:\juejin-kanpan\watchlist.json`

## 7. 未完成项

- 无
