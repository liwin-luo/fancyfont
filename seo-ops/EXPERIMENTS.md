# EXPERIMENTS — 实验记录

> 迁移自 seo/experiment-log.md（历史明细见该文件）。本表记录观察期内的活跃实验；新实验在此追加。

## 活跃实验

| Experiment ID | Page | Change | Hypothesis | Start | Baseline | Evaluation Date | Result |
|---|---|---|---|---|---|---|---|
| EXP-2026-11-26-A | 全站 29 页（es7/pt-br6/de5/zh11 + 破孤岛内链） | 批量本地化+内链 | 存量激活：Pending/CNI 转出，索引恢复 | 2026-11-26 | Indexed 33（11-19 口径）；215 URL 验证 0/30（判决均早于部署） | **2026-12-10 前后**（槽位 A 复盘） | 观察中 |
| EXP-2026-12-02-A | /learn/roblox-display-name-guide/（用户侧发布） | 新指南：roblox display name 规则 | 捕获 EN `roblox display name` 族与 Autocomplete `fancy font generator roblox`（A 类联想证据） | 2026-12-02 | 新页无基线 | 2026-12-16 | 观察中（**不改动该页，仅观察**） |
| EXP-2026-12-02-B | guides/ai 图片资源 | 大图压缩 W-1（ffmpeg：PNG 调色板量化 / JPEG q4） | 指南页加载减负 407KB，改善爬取与移动端体验 | 2026-12-02 | ig-profile 321K / discord-chat 225K / style-decorated 233K（合计 779K） | 2026-12-16（PSI 手测+GSC 抽查） | 已执行：合计 372K（-52%），目检+解码验证无劣化；线上效果待 12-16 评估 |

## 评估纪律

- 不以单日波动下结论；GSC 延迟 2-3 天；域名重评估期（11-10 起）波动不作策略证据。
- 无法证明因果时如实标注「相关性未定」。
