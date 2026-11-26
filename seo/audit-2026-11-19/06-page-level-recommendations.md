# 06 页面级修改方案(第一阶段:只分析,不改代码)

每条含:URL / Issue / Evidence / Severity / Root Cause / Fix / Files / Validation。

## 问题 1:域名接管后整站索引释放停滞(主因,域名级)

| 字段 | 内容 |
|---|---|
| URL | 全站(206 个 B 组 URL,其中 122 个 sitemap+200 真问题) |
| Issue | 11-08 新站接管域名后,Crawled-not-indexed 从 2→65→189→206 单调上升,16 天零回落;en 页未收录比例最高(74%) |
| Evidence | GSC 趋势(见 04 报告 §1-2);en 50/68 vs zh 31% 的比例倒挂;技术层全绿(canonical/hreflang/robots/308 均实测 ✅) |
| Severity | **Critical** |
| Root Cause | 🔶 待验证主判:Google 对"老域名换新内容"进入整站重评估。需 A 组 Indexed 导出确认 indexed 总量后定级 |
| Recommended Fix | ① 提供 A/C 组导出做第二轮对照;② GSC 对核心 20 页做"请求编入索引"(限速分批,勿全站刷);③ 确认旧域名内容在 GSC 旧 property 里的移除请求已提交;④ 保持 sitemap lastmod 准确,发布真实更新(内容改造见下)后自然触发重爬;⑤ **不要**为讨好收录批量加字数/加内链——无证据支持 |
| Files | 无代码改动(运营动作) |
| Validation | 2 周后 GSC Coverage 趋势回落;Performance 页面数上升 |

## 问题 2:small / tiny / superscript 三页族意图重叠

| 字段 | 内容 |
|---|---|
| URL | /small-fonts/、/tiny-text-generator/、/superscript-subscript-generator/(en 及各自 locale 版) |
| Issue | 三页输出工具同构(styleIds 重叠 5/9、9/10),同一意图族三页争抢 |
| Evidence | src/lib/style-pages.ts:88-89、:246-247、:253-255;tiny FAQ 自认 small caps 为替代(migration-en.ts:487-537) |
| Severity | High |
| Root Cause | 页面注册时按关键词拆页,未按输出差异拆 |
| Recommended Fix | 差异化不合并:tiny 保留全量 10 样式为主页;small 收窄到 smallCaps/spaced/monospace;superscript 收窄到 superscript/subscript;正文各保留自己的字形覆盖缺口内容(small:X 无小型大写;tiny:q/b/c/d 缺字;superscript:™/® 用法) |
| Files | src/lib/style-pages.ts(SHARED styleIds)、相关 locale copy 文件 FAQ |
| Validation | 三页渲染后输出网格两两重复样式 ≤2;30 天后三页中至少主页进 Indexed |

## 问题 3:cursive vs italic 输出网格大半相同

| 字段 | 内容 |
|---|---|
| URL | /cursive-fonts/、/italic-text-generator/(及 locale 版) |
| Issue | styleIds 双向重叠 5 个,渲染结果大半相同 |
| Evidence | src/lib/style-pages.ts:61-62 vs :240-241 |
| Severity | Medium |
| Root Cause | 同上 |
| Recommended Fix | italic 页移除 script/boldScript 两行;italic 正文保留 ℎ/Planck 独占段(migration-en.ts:434-485),cursive 保留 A–Z 表(Mathematical Script 段独占) |
| Files | src/lib/style-pages.ts、style-pages-migration-en.ts FAQ 不动 |
| Validation | 两页渲染网格交集 ≤2;两 URL 均保留(意图词不同) |

## 问题 4:styles / platforms hub 无独有正文

| 字段 | 内容 |
|---|---|
| URL | /styles/、/platforms/ ×5 语(5 个版本全部在未收录清单) |
| Issue | 正文=叶子页字段复用,无独有内容,判定 thin directory |
| Evidence | src/components/page-templates/hubs.tsx:62-75(卡片复用叶子 h1/description)、:124-132(limits.slice(0,2) 逐字聚合) |
| Severity | High |
| Root Cause | hub 页按导航枢纽设计,未给搜索用户独有信息 |
| Recommended Fix | 各补一节独有正文:styles hub 加"按场景选风格"决策表(昵称/简介/游戏名→推荐风格+理由);platforms hub 加"平台字符限制对比表"(来自各叶 limits,但写成**对比结论**而非逐字搬运,加"改名成本"列)。若两周后仍无收录信号,再评估 noindex(降级方案) |
| Files | src/components/page-templates/hubs.tsx、src/lib/ui-strings.ts、src/lib/hubs.ts |
| Validation | 每页新增 ≥1 个独有数据表;30 天 GSC 状态 |

## 问题 5:/symbols/ 纯字符列表(昨日 P0,维持)

| 字段 | 内容 |
|---|---|
| URL | /symbols/ |
| Issue | 388 字符纯列表+18 句注释,文字主体少 |
| Evidence | src/lib/content/tools-en.ts:34-156(:57-76 categoryNotes) |
| Severity | High |
| Root Cause | 昨日审计已定性(见 seo/audit-2026-11-18/06),本轮不重复展开 |
| Recommended Fix | 按昨日 P0 方案执行:每类补使用场景/组合示例,与 /blank-space/ 互链差异化 |
| Files | src/lib/content/tools-en.ts |
| Validation | 改造后 30 天 GSC |

## 问题 6:84 个 308 旧 URL 滞留 GSC(非问题,勿动)

| 字段 | 内容 |
|---|---|
| URL | /zh-cn/*、/id/*、旧 *-text-generator、/mcp/ 等 84 个 |
| Issue | 出现在 B 组,但全部为单跳 308 |
| Evidence | 本轮逐一 curl 核验(status=308 + redirect_url);/tmp 比对清单 84 条 |
| Severity | 无(信息项) |
| Root Cause | GSC 将 redirecting URL 记入 Crawled-not-indexed,属正常 |
| Recommended Fix | **不做任何处理**。尤其不要为"清零"把它们加回 sitemap 或改成 200 |
| Files | 无 |
| Validation | 无需 |

## 明确不建议的动作(审计原则约束)

- 不批量加正文长度:guide/learn 篇幅与主题已匹配。
- 不无差别加内链:现有 appearOn 反链机制(style-page.tsx:157-167)已健康。
- 不动 canonical/hreflang/sitemap/robots:实测全绿。
- 不删 Trust/Legal 页的 locale 版:12 个未收录是常态非问题。
