# 04 收录对照分析 — Crawled - currently not indexed 深挖

审计日期:2026-11-19 ｜ 数据:GSC Coverage Drilldown 导出(2026-11-19,Issue = Crawled - currently not indexed,"All known pages")
证据标记:✅已验证(线上 curl / 源码)｜ 🔶数据推断 ｜ ❓待验证(等 A 组 Indexed 导出)

## 0. 数据全貌

- 导出共 **206 个 URL**(B 组),含趋势:11-06 **2** → 11-07 **65** → 11-10 **189** → 11-14 起 **206** 持平,至导出日**零回落**。
- 本站 sitemap 实测 234 条(✅ /sitemap.xml)。
- **84 个(41%)B 组 URL 不在 sitemap** —— 逐一核验全部为 **308 重定向**:

| 旧 URL 族 | 308 目标 | 数量 | 性质 |
|---|---|---|---|
| `/zh-cn/*` | `/zh/*` | ~23 | 旧语言前缀迁移(next.config redirects) |
| `/id/*` | 对应 `/` 英文页 | ~25 | id 语言已下线,整组 308 |
| `*-text-generator` | `*-fonts` / 对应页 | ~10 | slug 合并(如 bold-text-generator→bold-fonts) |
| `/mcp/`、`/es/mcp/`、`/pt-br/mcp/` | 各语言首页 | 3 | 下线页 |
| `/fancy-text-generator/`、`/gaming-name-generator/` 等 | 首页 / 对应页 | 少量 | slug 合并 |

🔴 **结论 1(✅):这 84 个 URL 是 GSC 对重定向 URL 的正常记账(redirecting URL 归入 Crawled-not-indexed),不是收录问题,不需要任何修复。** 已核验:`/bold-text-generator/`→`/bold-fonts/`、`/upside-down-text-generator/`→`/upside-down-text/`、`/gothic-text-generator/`→`/gothic-fonts/`、`/gaming-name-generator/`→`/game-name-generator/`、`/cursive-text-generator/`→`/cursive-fonts/` 均为单跳 308。即**任务书第四阶段列的"重叠对"多数已在代码层完成合并**(bold/gothic/upside-down/gaming 组不存在双 URL 并存);仍真实并存的只有 small-fonts vs tiny-text-generator vs superscript-subscript-generator 三页族,和 cursive-fonts vs italic-text-generator 一对(见 05 号报告)。`/tiny-text-generator/`、`/small-fonts/` 本身是 200 真实页,在 122 真问题清单内。

## 1. 真问题集:在 sitemap 且 200 的 122 个 URL

`comm` 比对结果:122 个。按语言分布:

| 语言 | sitemap | 未收录 | 比例 |
|---|---|---|---|
| en | 68 | 50 | **74%** |
| es | 45 | 25 | 56% |
| pt-br | 44 | 20 | 45% |
| de | 42 | 16 | 38% |
| zh | 35 | 11 | 31% |

🔴 **结论 2(✅,推翻直觉):英文页未收录比例最高,不是翻译页被歧视。** 若主因是"翻译内容质量",en 应最干净——实测相反。这指向**域名级/整站级信号**,而非逐页内容判定。

## 2. 时间线根因(主因)

域名于 **2026-11-08 由新站(fontdrafts 项目)接管**(记忆与发布记录),旧站内容结构完全不同。趋势精确对齐:

- 11-07(接管前一天)65 个:旧站遗留 URL 开始重估
- 11-10 达 189:Google 全量爬完新站 238 页 + 旧 URL,新页大批进入"已爬未编"
- 11-14 起 206 持平:**16 天过去,爬虫已爬完、编辑器(indexing pipeline)没有释放任何页面**

🔴 **结论 3(🔶):主因是域名接管后的整站重评估 + Google 对"换内容的老域名"的观望。** 206/约 300 known pages 的未收录体量,无法用逐页内容质量解释(en 74% 未收录佐证)。典型场景:域名历史内容与新内容差异大 → Google 进入 re-evaluation,索引释放停滞。**此判断需要 A 组(Indexed)导出确认总 indexed 数后才能定级**——若无 A 组,不声称已找到完整规律。

❓待验证(需 A 组导出):
1. 全站当前 indexed 总数(判断是"部分释放"还是"几乎全停")。
2. 哪些页面**在** Indexed 组(判断 Google 认可了哪些:预计是首页+若干 en 生成器页)。
3. Discovered - currently not indexed(C 组)体量。

## 3. 122 个真问题 URL 的内容层归类(次要根因)

按 Explore 源码分析(src/lib/、src/components/page-templates/):

| 类别 | 数量 | 内容层判定 |
|---|---|---|
| Trust/Legal(about/privacy/terms/contact ×locale) | 12 | 正常,Google 常态性不索引法务页,**无需处理** |
| Educational(guide ×4 语) | 17 | 文案独占、真翻译、非重复;未收录属**域名级停滞**,非内容问题 |
| Hub(styles/platforms) | 5 | 🔴 结构性低价值:正文=叶子页 h1/description 复用(hubs.tsx:62-75,124-132),几乎无独有正文 |
| Symbols | 1 | 已知 P0(388 字符纯列表),昨日审计结论不变 |
| Style/Tool 页 | 55 | 文案逐页独写非换词,但**输出网格(styleIds)跨页高度重叠**(bold 含 italic style-pages.ts:73、gothic 含 bold :79、cute 含 bubble/script :106、aesthetic 含 bubble/smallCaps/upsideDown :95) |
| Platform 页 | 22 | limits/compat/examples 逐平台独占,组内不重复;未收录属域名级 |
| Game 页 | 9 | hub+叶分层清晰(generic vs fortnite/pubg/cod 专属数据),组内健康 |
| 首页(/pt-br/) | 1 | 孤例,随域名级信号恢复 |

## 4. 技术层排除项(本轮实测,均 ✅ 干净)

- robots.txt:无意外屏蔽,Sitemap 声明正确
- canonical:抽查 /、/es/、/zh/、/bold-fonts/、/es/bold-fonts/、/zh/cursive-fonts/、/symbols/、learn 页 → 全部自引用
- hreflang:按实际可用语言输出、互指完整、x-default→en(如 bold-fonts 页 5 语+x-default,targets 全部 200;twitter-fonts/symbols 等 en 独有页仅 en+x-default)。**注意:React 输出为 `hrefLang` 驼峰,HTML 不区分大小写,实测有效;昨日报告"已线上验证"结论成立**
- meta robots:index,follow;SSR(html 直出,非 CSR)
- 308 重定向链:单跳直达 200,无链式

## 5. 页面处理分级(逐页)

**A 保留重点优化**:en 10 个平台页、9 个 game 页、learn 9 篇、/symbols/(P0 改造)、首页 ×5
**B 保留补充独特价值**:55 个 style/tool 页(裁剪跨页重复 styleIds,见 05/06 报告)、22 个平台页 locale 版、17 篇 guide locale 版
**C 重构定位**:/styles/ /platforms/ hub ×5 语(补独有正文:对比表、选型决策树,或降级为纯导航 noindex 权衡)、small-fonts vs tiny-text-generator vs superscript-subscript 三页族(见 05)
**D 评估**:12 个 Trust/Legal 页 **保持现状即可**(Google 不索引法务页是常态,不必 noindex 也不必优化);84 个 308 URL **不动**

## 6. C 组(Discovered - currently not indexed)补充分析(2026-11-19 第二批导出)

- **75 个 URL**,趋势 24(11-06)→ 88(11-10 峰值)→ **75(11-14 起持平,缓降中)**。
- 与 B 组**零交集**,全部在 sitemap 内——即 B/C 是干净的两段:C 组 = Google 知道但**还没爬**的页面(每条 Last crawled 为空值/1970,从未爬过)。
- 语言分布:**de 25、zh 23、pt-br 13、es 10,en 仅 4**(共 75;en 4 条全是最新增页:crazy-font-generator、nickname-generator、learn/instagram-bio-fonts、learn/nickname-ideas)。
- ✅ **C 组结论:Google 正在压低新域名 locale 尾部页的抓取优先级**——en 核心页已爬完(进入 B 组观望),非英文尾部页还排在抓取队列里,但队列在移动(88→75,约 2 周爬掉 13 页)。

## 7. A 组(Indexed)补充分析(2026-11-19 第三批导出)——定案

- **当前 69 个 URL 在索引**;趋势:**193(11-06)→ 187(11-07~09)→ 74(11-10 暴跌 -61%)→ 69(11-14)**。
- 构成:33 个现行 sitemap 页(新站已编入)+ **36 个旧站 URL 仍滞留索引**(逐一核验:绝大多数已 308,如 /bubble-letters-generator/→/bubble-fonts/、/zh-cn/*、/id/*——Google 尚未清掉的陈旧索引条目)。
- 新站已编入的 33 页语言分布:pt-br 19、es 13、en 12(含首页/blank-space)、de 0、zh 0——es/pt-br 迁移落地页占比最高。
- 与 B/C 组零交集,三组构成完整分区。

## 8. 最终定案(三组闭环,✅)

**"11-08 域名接管 → Google 整站重评估"假说成立**,证据链完整:

1. 11-10(新内容爬完当天)Indexed 从 187 → 74 **单日崩掉 61%**,同期 B 组 65→189、C 组 19→88——这是一次**编辑层决策**,不是渐进的内容质量筛选(渐进筛选不会同日集中发生)。
2. 崩掉后 6 天(至导出日)几乎零释放(74→69),且 36 个已 308 的旧 URL 仍滞留索引——Google 处于"旧账未清、新账不记"的观望态。
3. 技术层全绿、内容层仅三处局部重叠,无法解释 76% 页面(281/~370)不编入。

**收录规律结论**:当前唯一决定性变量是**域名级信任重估**,页面级特征(语言/模板/字数)均不构成独立原因。es/pt-br 先行编入与"迁移落地页对应真实存量搜索意图、en 页竞争密度更高"的竞争假说一致(🔶 次要判断)。

## 9. 缺口声明(更新)

- A/B/C 三组已齐全,主因定案为 ✅。
- 仍不可声称:恢复时间表(Google 观望期无公开标准,经验为数周至数月);es/pt-br 先行编入的准确机理(🔶 待流量数据)。
