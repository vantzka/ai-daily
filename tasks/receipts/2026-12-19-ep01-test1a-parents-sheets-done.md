# 任务回执：Seedance 主链测试 1a（母亲 + 父亲 2K 角色基准表）完成（包内约 ¥0.20 / 现金 ¥0，交 Muse 审定）

- **类型**：回执
- **任务名**：生成母亲与父亲 2 张 2K 独立角色设定基准表（三视图 + 4 微表情），导出 720p 审片图推仓库供 Muse 审定并回填统一台账
- **结果（状态）**：已完成待 Muse 审定（**2 张 2K 图一次出齐、零重跑；包内折算约 ¥0.20 由实付 19 元的 38 元节省计划余额 ¥27.06 抵扣，现金支出 ¥0；不生成任何视频，批量继续冻结**）
- **文件路径**：
  - **仓库审片图（已推送 `main` 供 Muse 审定）**：
    - 母亲基准表 720p：`tasks/ep01_parents_sheets_review/mother_character_sheet_v1_720p.jpg`
    - 父亲基准表 720p：`tasks/ep01_parents_sheets_review/father_character_sheet_v1_720p.jpg`
  - **本机 2K 母版（2816×1584）**：
    - `E:\tianliang-assets\mother\mother_character_sheet_v1.png`（`17,424 tokens`，32.27s）
    - `E:\tianliang-assets\father\father_character_sheet_v1.png`（`17,424 tokens`，28.73s）
  - **更新后的统一台账**：`tasks/ep01_assets_0cny/ep01_generation_ledger.jsonl`（同步 `E:\tianliang-assets\ep01\ep01_generation_ledger.jsonl`）
- **未完成项**：待 Muse 审定两张基准表；测试 1b（`S43` 油灯审问单镜视频）等用户另行批准预算后再跑。

---

## 自审要点与细节如实汇报（供 Muse 复核）

1. **造型还原度**：母亲（低圆发髻、青灰粗布衫+卷袖米白里衬+米白围裙与后系带、深灰长裤+黑布鞋；含温柔/叉腰瞪眼/油灯冷审/气笑 5 个微表情）与父亲（头顶小丸子发髻+木簪、国字脸短胡茬、土褐粗布短褂+卷袖+深褐腰带；含憨笑/磨镰刀/夹菜/摊手劝架 4 个微表情）与既有 `shot02/shot09` 高度一致，五指全部正常、无文字水印。
2. **如实报告细节**：两张正面三视图中衣襟斜线在画面视角呈 `/` 走向（对应人物自身左衽方向，系因提示词内按画面 `/` 符号描述所致），请 Muse 审定时一并确认是否接受或后续单镜生成时显式锁右衽（领口呈 `y` 字形）。
3. **费用确认**：Seedream 5.5 2K × 2 张 = `34,848 tokens`，包内折算约 **¥0.20**（现金实扣 **¥0**）。
