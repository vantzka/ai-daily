# 完成回执：掘金本地行情 HTTP 接口层与 2 分钟盘中实测（接看盘页第 1 步）

- **类型**：回执
- **任务名**：搭建掘金本地 HTTP 行情接口层（127.0.0.1）、最小测试页及 2 分钟盘中实测与重启恢复验证
- **结果（状态）**：已完成
- **完成时间**：2026-12-23 09:59 (+08:00)
- **实扣费用**：0 元（仅订阅行情、不开通交易、不绑卡、不下单、未装 C 盘；Token 仅存本机 `D:\juejin-kanpan\.gm_token`，未写入聊天/仓库/回执；未修改精简看盘页本身）

## 1. 本地接口地址与 JSON 样例

- **绑定地址**：仅绑定本机回环 `127.0.0.1:18765`（已用 `Get-NetTCPConnection` 确认无公网/局域网暴露；响应头开启 `Access-Control-Allow-Origin: *` 与 `Cache-Control: no-store`，精简看盘页可直接 `fetch`）
- **端点列表**：
  - `GET http://127.0.0.1:18765/quotes` —— 返回行情 JSON 数组
  - `GET http://127.0.0.1:18765/health` —— 返回服务、子进程守护与订阅状态
  - `GET http://127.0.0.1:18765/` —— 最小测试页（亦可直接双击 `D:\juejin-kanpan\test_quotes.html` 打开）

### `GET /quotes` 实际返回样例
```json
[
  {
    "symbol": "SHSE.000001",
    "name": "上证指数",
    "price": 3598.5439,
    "quote_time": "2026-12-23T09:55:54.042+08:00",
    "recv_time": "2026-12-23T09:55:54.074+08:00",
    "lag_seconds": 0.032,
    "source": "juejin"
  },
  {
    "symbol": "SZSE.301382",
    "name": "蜂助手",
    "price": 25.75,
    "quote_time": "2026-12-23T09:55:54.000+08:00",
    "recv_time": "2026-12-23T09:55:55.638+08:00",
    "lag_seconds": 1.638,
    "source": "juejin"
  }
]
```

### `GET /health` 实际返回样例
```json
{
  "status": "ok",
  "source": "juejin",
  "bind": "127.0.0.1:18765",
  "server_time": "2026-12-23T09:57:45.543+08:00",
  "started_at": "2026-12-23T09:55:23.626+08:00",
  "uptime_seconds": 141.9,
  "collector_alive": true,
  "collector_restarts": 0,
  "gm_connected": true,
  "subscribed": true,
  "subscribed_symbols": ["SHSE.000001", "SZSE.301382"],
  "total_ticks": 93,
  "last_error": ""
}
```

## 2. 脚本与配置文件路径（均在 `D:\juejin-kanpan\` 内）

- **一键启动脚本**：`D:\juejin-kanpan\start_quote_server.bat`
- **HTTP 接口服务源码**：`D:\juejin-kanpan\juejin_quote_server.py`
  - 采用**双进程隔离架构**（实测发现单进程混跑 `gm` C++ SDK 回调与 Python HTTP 线程约 60 秒后易阻塞，改为子进程纯跑 `gm` 实时采集并原子写入 `D:\juejin-kanpan\data\live_state.json`，主进程纯跑 `127.0.0.1:18765` HTTP 服务并自动守护拉起子进程，彻底消除阻塞）。
- **自选标的配置文件**：`D:\juejin-kanpan\watchlist.json`（JSON 数组配置，后续增减自选股仅需改此文件并重启服务）
- **最小测试页**：`D:\juejin-kanpan\test_quotes.html`（亦由 `http://127.0.0.1:18765/` 托管，1.5s 轮询，展示两标的实时价、行情时间、本地收到时间、lag、`source='juejin'` 及原始 JSON）

## 3. 盘中 2 分钟连续实测数据（2026-12-23 09:55:39 ~ 09:57:45）

- **连续运行时长**：`125.9` 秒（总运行至 `141.9` 秒，累计收到 `93` 条实时 Tick）
- **轮询错误次数**：`0` 次（1 秒/次轮询 `GET /quotes`，全程 HTTP 200）

### 每标的刷新间隔与 lag 统计
| 标的 | 名称 | 2 分钟内更新帧数 | 刷新间隔最小 (秒) | 刷新间隔中位 (秒) | 刷新间隔最大 (秒) | lag 最小 (秒) | lag 中位 (秒) | lag 最大 (秒) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `SHSE.000001` | 上证指数 | **47** | `1.289` | **`2.997`** | `3.259` | `0.024` | **`0.034`** | `0.291` |
| `SZSE.301382` | 蜂助手 | **39** | `2.814` | **`3.021`** | `6.000` | `1.586` | **`1.701`** | `1.800` |

### 4 个不同时刻 `GET /quotes` 实际返回样本
| 采样点 | 采样时间 (+08:00) | `SHSE.000001` 价 / `quote_time` / `lag` | `SZSE.301382` 价 / `quote_time` / `lag` | `source` |
| --- | --- | --- | --- | --- |
| T+5.1s | `09:55:44.755` | `3597.699` / `09:55:42.042` / `0.044s` | `25.74` / `09:55:42.000` / `1.643s` | `juejin` |
| T+45.7s | `09:56:25.401` | `3598.4822` / `09:56:24.042` / `0.035s` | `25.72` / `09:56:21.000` / `1.697s` | `juejin` |
| T+85.3s | `09:57:04.967` | `3598.593` / `09:57:03.042` / `0.030s` | `25.71` / `09:57:03.000` / `1.740s` | `juejin` |
| T+122.8s | `09:57:42.490` | `3598.9167` / `09:57:42.042` / `0.034s` | `25.70` / `09:57:39.000` / `1.689s` | `juejin` |

完整 2 分钟原始实测报告已存本机：`D:\juejin-kanpan\data\http_2min_report.json`。

## 4. 断开 / 重启恢复验证

1. **断开**：强制终止原服务及采集子进程后，访问 `http://127.0.0.1:18765/health` 确认端口关闭不可连。
2. **重启恢复**：重新启动 `juejin_quote_server.py`（重启时间 `09:58:11.729+08:00`），约 3 秒内完成行情服务重连与 `SHSE.000001,SZSE.301382` 重新订阅。
3. **恢复后实测**（重启后 `21.7s`）：
   - `GET /health`：`status="ok"`、`collector_alive=true`、`gm_connected=true`、`subscribed=true`、`total_ticks=14`
   - `GET /quotes`：
     - `SHSE.000001`：`3597.165`（`quote_time: 09:58:33.042`，`lag: 0.020s`，`source: "juejin"`）
     - `SZSE.301382`：`25.63`（`quote_time: 09:58:30.000`，`lag: 1.798s`，`source: "juejin"`）
   - 恢复验证通过，当前服务保持在线运行。

## 5. 最小测试页截图

- 仓库相对路径：`tasks/receipts/2026-12-23-juejin3-testpage.png`
- 截图说明：展示 `http://127.0.0.1:18765/` 绿色 `服务正常 (juejin · 已订阅 2 只)` 徽章、上证指数与蜂助手实时价格、`quote_time`、`recv_time`、`lag`、`source="juejin"` 及下方 `GET /quotes` 原始 JSON 响应。

![掘金本地行情接口最小测试页实测截图](./2026-12-23-juejin3-testpage.png)

## 6. 文件路径

- 本完成回执：`E:\ai-daily\tasks\receipts\2026-12-23-juejin3-done.md`
- 本轮接单回执：`E:\ai-daily\tasks\receipts\2026-12-23-juejin3-accept.md`
- 测试页截图：`E:\ai-daily\tasks\receipts\2026-12-23-juejin3-testpage.png`
- 本地服务与脚本：`D:\juejin-kanpan\juejin_quote_server.py`、`D:\juejin-kanpan\start_quote_server.bat`、`D:\juejin-kanpan\watchlist.json`、`D:\juejin-kanpan\test_quotes.html`

## 7. 未完成项

- 无
