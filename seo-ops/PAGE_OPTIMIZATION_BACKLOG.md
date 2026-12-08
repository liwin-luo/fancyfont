# PAGE_OPTIMIZATION_BACKLOG — 存量页优化库

> 建档：2026-12-02。每周上限 4 页。每项修改必须记录原因与预期效果（进 EXPERIMENTS.md）。

| ID | 页面/范围 | 问题 | 证据 | 状态 |
|---|---|---|---|---|
| O-1 | public/guides/ + public/ai/ 大图 | ig-profile.png 321K、discord-chat.png 225K、style-decorated.jpg 233K 拖慢指南页加载 | 12-02 本地扫描（A） | **DONE 2026-12-02**（-407KB，见 WEEKLY_PLAN W-1 / 周报） |
| O-2 | zh 平台页正文补强 | 11-24 全站质检遗留：zh 平台页内容偏薄 | seo/audit-2026-11-24 QC 报告（A） | **CLOSED 12-02**（W-2 核实完成：薄页前提已被 11-26 release 兑现，实测 936–955 中文字符/页；勿再立案） |
| O-3 | 大图压缩第二梯队 | style-chicano 155K、style-cursive 129K、style-elegant 127K | 12-07 复测（A）；W-1 同模式已验证 -36%~-60% | **已排入 2026-12-07 周期队列（P2）** |
| O-4 | 四语种 styles hub ↔ 子页内链均衡 | es/de/pt-br hub 挂载子页少，内链结构偏薄 | sitemap 对比（A） | 随 C-1 批次一并处理 |

## 已闭环（勿重复立案）

- 镜像页 meta desc（11-24 轮遗留）→ 12-02 线上抽查 zh 平台页×6 + 四语种 hub 全部存在 ✅
- symbols 元数据动态计数、editor title/desc、177 页 hero alt（11-24 P0/P1）→ 已随 11-26 部署上线 ✅
- 39 对高相似页面 → 11-24 裁定为 UI 假象，勿再立案 ✅
- es/de styles hub 本地化 → 12-02 线上实测 title/H1/正文均已本地化 ✅
