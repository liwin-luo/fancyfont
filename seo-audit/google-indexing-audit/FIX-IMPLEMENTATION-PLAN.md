# FIX IMPLEMENTATION PLAN — 修复实施计划

**原则:** 本轮审计确认技术层无 P0 缺陷。以下计划中「P0」是行动项(数据通道),不是网站缺陷;所有网站侧改动均为小改动、低风险。**本阶段 Audit Only,以下任何一项未经确认不执行。**

---

## P0

| 优先级 | 问题 | 证据 | 影响范围 | 修复方法 | 风险 |
|---|---|---|---|---|---|
| P0 | GSC 数据通道断供:重评估是否解除、11-26/12-03/12-10 三批页面转正率完全不可观测 | 实测:仓库无 API 凭证(seo-ops/DATA_SOURCES.md 记载「仅人工导出」);本会话浏览器访问 GSC 被重定向到登录页;12-03 CNI 导出未归档进 GSC_HISTORY | 全部决策(冻结解除、建卡、归因) | 方案 a(推荐):人工登录 GSC 导出 ①Page Indexing 全量原因分布 ②5 份子 sitemap 状态 ③Crawled/Discovered-not-indexed 两组 URL 清单,归档进 `seo-ops/GSC_HISTORY/2026-12-11/`;方案 b:提供 GSC 只读 OAuth 凭证接 API;方案 c:用户 Chrome 接入 ZCode Browser Bridge 供 Agent 驱动真实界面 | 无网站风险;数据缺口风险为「12-10 冻结解除决策悬空」 |

## P1

| 优先级 | 问题 | 证据 | 影响范围 | 修复方法 | 风险 |
|---|---|---|---|---|---|
| P1 | `/font-changer/`、`/star-symbols/` 零内链孤岛 | 全站爬取:两页 internal_inlinks=0,277 页中仅这两页从任何入口不可达;与 GSC 截图「Referring page: None detected」吻合 | 2 个 12-10 新页 | ①`src/lib/contextual-links.ts` NEIGHBORS 邻接表加 2-3 条(如 font-changer↔cool-font-generator/snapchat-fonts;star-symbols↔symbols/blank-space);②footer en-only 区补 star-symbols(与 Symbols/Blank Space 同区);③两页互入对方 related | 极低;纯内链新增 |
| P1 | sitemapindex 拆分后 5 份子 sitemap 在 GSC 的提交状态未确认 | 12-10 拆分;robots.txt 已声明 6 文件;GSC 侧是否重提无记录(12-07 周报列「需人工操作:GSC sitemap 重提」) | 全站发现通道 | 人工在 GSC Sitemaps 页确认 5 份子文件状态;若未提交则提交 `sitemap-en.xml` 等 5 份 | 无 |

## P2

| 优先级 | 问题 | 证据 | 影响范围 | 修复方法 | 风险 |
|---|---|---|---|---|---|
| P2 | sitemapindex 子文件 lastmod=2026-11-18,但 sitemap-en.xml 已含 12-10 变更 | 12-11 实测 index 内容 vs 子文件内容 | 1 个子文件的 lastmod 信号自洽性 | `scripts/gen-locale-sitemaps.ts` index 段:子文件 lastmod 取该语言条目 max(lastmod)(en 将变 12-10),其余不变 | 极低;符合站群「最简四项」约定 |
| P2 | `/de/` 首页 H1 未本地化(英文「Fancy Font Generator」) | 12-11 实测:title/desc/正文均德语,H1 英文;es/pt-br/zh H1 均已本地化 | 1 页 | HOME_SEO 的 de 条目 H1 改德语(如「Zierfont-Generator」,与现有 title 词一致) | 极低 |
| P2 | zh 页 hreflang=`zh-Hans` vs html lang=`zh-CN` 口径不一 | src/lib/i18n.ts:35,43 | zh 全部 60 页信号一致性 | 二选一统一(建议 hreflang 保持 zh-Hans、html lang 改 `zh-Hans`,或反向统一为 zh-CN;倾向前者,因 hreflang 目标受众语义更准) | 极低;全站 zh 页 head 变更 |
| P2 | styles/platforms hub(×5 语言)无独有正文 | 11-19 审计 05/06 立案,本轮复核:hubs.tsx:62-75,124-132 正文复用叶子字段;10 个 hub 页内链低价值 | 10 页 | 补 300-500 词独有内容(风格对比表/选型决策树/平台限制对照)——与 11-19 方案一致,非新增决策 | 中;需文案投入 |
| P2 | en 迁移页群文案最薄(600-780 词)+ styleIds 网格跨页重叠 | 12-11 抽样:cool/elegant/dark/heart/coquette/chicano/preppy/crazy 词数均低于全站中位;11-19 已立 styleIds 重叠案 | ~10 个 en 样式页 | 沿用 11-19 建议:裁剪跨页重复 styleIds + 逐页补独特段落(历史典故/字符对照/平台适配),分批做 | 中 |
| P2 | 指南页逐篇 `updated` 未用于 sitemap lastmod | src/lib/sitemap-entries.ts:100 用全局日期;guides 数据有逐篇 updated | 51 篇指南 lastmod 精度 | `sitemap-entries.ts` 指南段改用 `guide.updated`(可选,与站群「页面级真实日期」约定一致) | 极低 |

## 观察/不需要行动

| 项 | 结论 |
|---|---|
| 84 条重定向 URL 在 GSC「Crawled-not-indexed」 | 正常记账,勿修(11-19 审计结论,本轮维持) |
| 56 条 zh-cn/id 幽灵条目 | 301/308 已覆盖,自然衰减;勿重复排查 |
| 5 个指南 hub 不入 sitemap | 刻意决策(hub 等 P1 补正文);indexable+有内链,可自行发现;补正文后再入表 |
| `/404/` 静态路径 | Next 自动注入 noindex 兜底,勿动 |
| changefreq/priority 手工估值 | Google 已忽略,无害,维持站群约定 |

---

## 执行顺序建议

1. **立即(本周内):** P0 GSC 导出/授权 → 读取转正数据 → 决定 12-10 冻结解除口径;P1 内链补齐(小改动可随下次部署);P1 GSC 确认 5 份子 sitemap。
2. **下一部署窗口:** P2 的 4 个小项(index lastmod / de H1 / zh 口径 / 指南 lastmod),一次改动一次部署。
3. **内容批次:** P2 hub 正文与 en 迁移页文案,按周内容节奏排卡,勿一次性铺开。
4. **验证方式:** 每项修复后 `npm run build` 全绿 → vercel --prod → 线上 curl 抽查;内链项 2 周后用 GSC 覆盖率对比 star-symbols/font-changer 状态变化。
