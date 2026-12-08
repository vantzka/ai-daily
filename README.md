# AI Daily · 每日早报

纯静态每日早报展示页，托管于 GitHub Pages。

在线地址：https://vantzka.github.io/ai-daily/

## 目录结构

```text
ai-daily/
├── index.html                  # 早报展示与归档单页入口
├── styles.css                  # 社论报刊排版与日间/夜间主题样式
├── app.js                      # 零依赖 Markdown 解析与路由逻辑
├── briefs/
│   ├── YYYY-MM-DD.md           # 每日早报（每期一个文件，文件名为日期）
│   └── index.json              # 自动生成的期数索引文件
├── scripts/
│   └── build-index.mjs         # 扫描 briefs/*.md 并生成 briefs/index.json
├── .github/workflows/pages.yml # 推送 main 后自动构建并部署 GitHub Pages
├── .env.example                # 环境变量占位模板
└── .gitignore                  # 排除 .env 等敏感文件
```

## 每日更新流程

1. 将当期早报保存为 `briefs/YYYY-MM-DD.md`（建议包含 `# 标题` 与 `## A股收盘`、`## 今日看点`、`## 天气`、`## 宏观` 等二级栏目）。
2. （可选）本地运行 `node scripts/build-index.mjs` 刷新 `briefs/index.json`。
3. 提交并推送到 `main` 分支，GitHub Actions 会自动重建索引并更新线上页面。

## 本地预览

```bash
node scripts/build-index.mjs
npx serve .
```
