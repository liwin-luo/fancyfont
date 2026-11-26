# 02 逐页面 SEO 内容审计

审计日期：2026-11-18 ｜ 覆盖：按页面类型全量核查（模板级逐字审读 + 每类代表页深审），TDK 清单见子代理全量表（77 slug / 238 URL 无一缺 Title/Description/H1 ✅）
证据标记：✅已验证 ｜ 🔶推断 ｜ 💡建议 ｜ ❓待验证（待 GSC）

## A. 模板级共性结论（✅ 源码逐模板审读）

| 模板 | TDK | H 结构 | 正文模块 | JSON-LD | 深度评价 |
|---|---|---|---|---|---|
| 首页 | ✅ 良好 | H1+6 个 H2 | 1 段引言 + 工具 + 4 组卡片 + FAQ5 | WebSite+FAQPage | 薄：无定义段，全靠 FAQ 承接信息意图 |
| 风格页 ×28 | ✅ | H1 + 3 内容 H2 + FAQ6 | 引言 2 段（含定义）/步骤 4/原理 2 段/CompatNote/FAQ | WebApp+FAQ+HowTo+BC | **全站最强**；但步骤与 HowTo 全站同构（同 4 步形状），about 仅 2 段、无字符表 |
| 平台页 ×22 | ✅ | H1 + 5 H2 + FAQ6 | 限制表/在哪可用/示例 chips/工具/步骤/FAQ | 同上 | 限制表是优质 GEO 资产；**缺"平台原理"正文段**（风格页有、平台页没有，不对称）；邻居内链仅 1 条 |
| 指南 ×18 | ✅ | H1 + 2-4 H2（无 H3） | 引言/正文/表格/FAQ3 | Article+FAQ+BC | FAQ 仅 3 条低于全站标准 6；无 TOC；无 prev/next |
| Hub ×3 | ✅ | H1 + 分组 H2 | **仅 1 句正文** | BC | 全站最薄，llms.txt 承诺的 "Unicode block notes" 在 hub 上不存在（表述与页面不符🔶） |
| symbols/blank-space | ✅ | H1+4-5 H2+FAQ6 | 直接答案引言 + 码点正文 | WebApp+FAQ | 无面包屑 ✅、无 HowTo（有步骤却未标）；symbol 分类只在客户端工具内渲染，爬虫看不到分类结构 |

## B. 代表页逐页审计

### B1. `/`（首页）
- 意图：Navigational+Informational 混合（fancy fonts / font changer，500k 级 ✅KP）。
- T：`Fancy Font Generator — 182 Styles & 27 Nickname Frames` ✅ 主词正确（fancy 涨、stylish 跌 -90% 已避开）。D 补过 copy and paste ✅（handlers.tsx）。
- 问题：① H1 与 T 数字口径不一致（T 182、H1 无数字，🟢 可接受）；② **无 "What is fancy text?" 定义 H2**——头部查询里 "what is fancy text" 类问题式意图只能靠 FAQ 散答；③ Guides 区只展示 4/16。
- 结论：**保留为主，补 1 个定义模块即可（P1）**。

### B2. `/cursive-fonts/`（风格页标杆，✅ 线上 SSR 验证）
- T/H1/正文/FAQ/JSON-LD 全部合格；H1=T 主词对齐 ✅（TDK 旧建议"bold T/H1 统一"已在新模板普遍落实）。
- 问题：① about 段 2 段即止，无"按字母浏览"锚点（单字母词族 500k+900% 💡KP 建议）；② 步骤文案与全站同构。
- 结论：基本保留（P2 补强）。

### B3. `/gothic-fonts/` vs `/medieval-fonts/` vs `/dark-font-generator/` vs `/chicano-font-generator/`（blackletter 四页组 ⚠️）
- ✅ gothic 标题已含 Old English；medieval 是独立 en 新页（EMD 直打 `medieval font generator`，竞品无专页 ✅二轮 SERP）。
- 风险：四页共享 fraktur 字母表，查询可能互相轮替。既有成组监控设计正确；**新增 medieval 后监控组需扩为四页** ❓待 GSC。
- 结论：暂不改文案，靠 GSC 查询重合裁决（符合"没有 28 天展示不动标题"的既定纪律）。

### B4. `/symbols/`（被低估的金矿页，KP：symbols 簇 6.46M、7 个 500k 头词 ✅）
- T：`Symbols Copy and Paste — 388 Hearts, Stars & Wings`。
- 问题（P0 级机会）：
  1. T 未含 `text symbols` / `cool symbols` 两个 500k 词根（TDK 调整文档明确建议过，未落地 ✅核实）。
  2. 分类（hearts/stars/wings/arrow…）只在客户端组件里，**服务端 HTML 无分类 H2/锚点**——长尾 "heart symbols copy and paste"(500k) 无着陆文本。
  3. 无面包屑、不在两大 hub 网格主位。
  4. 无按美学分区（goth/cute/aesthetic 子簇 8+ 变体 ✅二轮竞品）。
- 结论：**本页是全站性价比最高的单页改造对象（P0）**。

### B5. `/blank-space/`（验证成功：invisible character+blank space 双 500k 已在 T ✅）
- 正文含 U+3164/U+2800/U+3000 码点说明（优质 GEO 材料）。
- 问题：三字符对比只在散文里，**缺 U+3164 vs U+2800 vs U+3000 对比表**（最强 AI 引用对象）；es 语区缺页（西语 free fire 空格簇 5k 与本页意图直接相关 💡）。
- 结论：P1 加表；es 版待语区策略确认。

### B6. `/platforms/instagram-fonts/`（平台页标杆）
- 限制表（Name 30/Bio 150/@username 纯文本）+ 4 bullets"哪行哪不行"是真实差异化 ✅。
- 问题：**style-qualifier 锚点缺失**——`instagram font generator bold/tiny/aesthetic` 类修饰词是 platform 簇 998 词主干（✅二轮 SERP），竞品 refont.ai 用 10-H2 结构占位，我们只有 1 个 H2 话题链。P1。
- 同构问题覆盖：whatsapp-fonts（+900% 风口页，内容投入优先级应最高 💡）、discord-fonts（SERP #1=GitHub、#2=Reddit，软档 ✅实测 SERP，进前 10 现实）。

### B7. `/learn/` 指南组
- en 16 篇信息增益选题正确（box 排障/封号规则/无障碍/LingoJam 对比——竞品几乎无人做 ✅）。
- 问题：FAQ3 条、无 H3、无 TOC、无 prev/next；llms-full.txt **不含指南正文**（✅llms.ts:135-141 只导出 description+FAQ）——指南是我们最强的可引用资产却不在 AI 全文清单里，P1 修复。

### B8. zh 独有页（decorated-nicknames + 5 中文平台页 + 2 中文指南）
- 中文策略（装饰框而非假字母）与"中文透传"边界声明一致 ✅。不纳入本轮 TDK 修改（无 KP 中文语料 ❓待验证）。

## C. 全站问题清单（汇总，按优先级）

| # | 问题 | 位置 | 原因 | 用户影响 | SEO/GEO 影响 | 优先级 |
|---|---|---|---|---|---|---|
| 1 | symbols 页缺 text/cool symbols 词根与分类锚点 | /symbols/ T+服务端 HTML | 分类数据只在客户端 | 找分类符号的用户靠滚动 | 放弃 3 个 500k 词族着陆文本 | **P0** |
| 2 | sitemap 233 vs 注册表 238 差异 | src/app/sitemap.ts | lastmod/新增页口径 | 无 | 新页发现延迟 | **P0 核对** |
| 3 | hub 正文 1 句 | /styles/ /platforms/ | 模板即目录 | 无实际影响 | 0.9 priority 页无承接力；hub 无 GEO 引用对象 | P1 |
| 4 | llms-full 缺指南正文与 symbols/blank-space | src/lib/llms.ts | 导出范围未扩 | 无 | AI 引用资产不全 | P1 |
| 5 | 平台页无 style-qualifier H2 | 22 平台页模板 | 模板未含 | 无 | platform 簇长尾 998 词锚点缺失 | P1 |
| 6 | symbols/blank-space 无面包屑+HowTo | 两页 tsx | 迁移页未接入模板体系 | 略 | 结构不一致、少 1 个富结果类型 | P1 |
| 7 | 指南 FAQ 3 条、无 TOC/prev-next | guide.tsx | 模板简化 | 中 | 站内流转与 FAQ 覆盖弱 | P1 |
| 8 | zalgo 页缺 blur 小节 | zalgo-text 内容 | 未落地 KP 建议 | 无 | 放弃 50k+900% 词族段落 | P1 |
| 9 | heart↔symbols 意图边界依赖散文 | heart-font-generator vs /symbols/ | 心形 500k 簇跨两页 | 略 | 需 GSC 裁决（已列监控）❓ | P1 监控 |
| 10 | 无站点级 Organization 实体 | /about/ + schema.ts | 只有 workMeta 引用 | 略 | E-E-A-T 实体信号弱 | P2 |
| 11 | contentUpdated=2026-11-7 已陈旧 | site.ts | 手动常量 | 无 | lastmod 失真 | P2 |
| 12 | es 语区缺 whatsapp/discord 指南 | guides-es.ts 仅 4 篇 | 翻译范围未扩 | 中 | es whatsapp 高频词无着陆 💡 | P2 |
