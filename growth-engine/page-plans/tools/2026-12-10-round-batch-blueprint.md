# Blueprint — 2026-12-10 批次(A1-A5 实施记录)

> 用户 2026-12-10 授权"帮我做吧"=进入 PHASE 4+5,冻结由用户解除(如实记录)。A 类 5 候选全部实施,首版仅英文(总案 §11.1 第一阶段纪律)。部署未执行,等用户最终批准(PHASE 6)。

## 已实施清单

| 候选 | URL | 实现模式 | 关键文件 |
|---|---|---|---|
| A4 /new-year-fonts/ 82分 | 样式页(christmas 同型) | style-pages.ts SHARED+theme+gap-en 文案+hubs script 组 |
| A5 /y2k-font-generator/ 78分 | 样式页 | 同上+hubs cute 组 |
| A3 /snapchat-fonts/ 81分 | 平台页(第 24 个) | platform-pages.ts SHARED+theme+gap-en 文案+hubs social 组 |
| A1 /font-changer/ 90分 | 工具页 | 新路由+(tools-en.ts fontChangerEn)+sitemap-entries |
| A2 /star-symbols/ 83分 | 工具页 | 新路由+starSymbolsEn+SymbolsTool 加 initialCategory 可选 prop |

## 设计决策记录

1. **A1 路线裁决**:按上轮推荐走独立页(SERP 先例:fontchanger.net 专用页 #1,Google 对 changer/generator 词分别返回专用页);差异化框架="换个字体粘贴出去"(场景),首页保持"花体生成器"(产品);互链 font-changer↔首页工具↔editor。title/description 与首页零重复。
2. **A2 形态裁决**:独立词族页(词族页模式=styles hub→style pages 同构);SymbolsTool 加可选 `initialCategory` prop(默认 null,行为不变,零回归风险)。
3. **wrapper 标签复用**:ui-strings wrapperLabels 是全 locale 强类型字典,新页只复用既有键(sparkles/sparkleBorder/vaporwave/haze),零基建改动。
4. **sitemap 适配**:工作区存在并行未提交的 sitemap 重构(13:04,条目逻辑迁至 src/lib/sitemap-entries.ts+按语言子 sitemap)。已在新事实来源登记两个新工具页路径;样式/平台页经注册表自动收录。**未触碰并行方的其他改动(robots.ts/package.json/gen 脚本)**。
5. **内容纪律**:全部示例芯片为引擎真实输出(npx tsx 生成,逐字一致);ñ/é 直通行为写成诚实内容点(Feliz Año Nuevo → 𝐅𝐞𝐥𝐢𝐳 𝐀ñ𝐨 𝐍𝐮𝐞𝐯𝐨);每页含 honest boundary(不做字体文件/不做图片)、平台兼容、无障碍提示(QC 内容红线对齐);facts 保守(X 页同款 "About 15 characters" 式表述)。
6. **hreflang**:5 页首版仅 en,sitemap alternates 自动只有 en+x-default(框架按 copy 键决定,无指向 404 的语言变体)。

## 验收结果(2026-12-10)

- `npm test`:63/63 通过(tdk-budget/locale-nav/inline-links/copy-groups/text-styles/cjk/zalgo-clean 全绿)
- `npm run typecheck`:0 错误
- `npm run build`:成功;out/ 284 html(+5 新页);sitemap.xml 278 `<loc>`(273+5)
- `node scripts/qc-sweep.mjs`:285 页扫描,**5 个新页零违规**(全站 flagged 项均为既有遗留:法务页/zh 平台 UI 相似度/learn 两篇 desc 162/165/404/验证文件)
- H1 唯一且匹配意图;hub 双 hub 收录确认;引擎芯片在 HTML 中确认;tdk-budget 测试通过(title ≤60/desc ≤160)

## 未做/移交

- 部署:**未执行**。且部署硬门禁"git status 不干净即停"当前触发——工作区含两批未提交改动(本批 5 页 + 并行 sitemap 重构),须用户裁决提交策略后方可部署。
- GSC 重提 sitemap、IndexNow:部署后动作,同样等用户。
- 本地化(es/pt-br/de/zh):待 EN 有 GSC 数据后按总案 §11 二阶段。
- 3 个 UNAVAILABLE SERP 补查(bow/sparkle/letras raras)+ kawaii/valorant SERP:下一轮研究项。
