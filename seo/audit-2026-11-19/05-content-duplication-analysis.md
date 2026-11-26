# 05 内容重复与页面重叠分析

审计日期:2026-11-19 ｜ 方法:源码逐文件核对(src/lib/style-pages.ts、platform-pages.ts、content/*、page-templates/*)
原则:不以 URL 相似判重,以意图/功能/输出/正文四维判定

## 总体判定

全站只有 3 种内容模板(style-page / platform-page / guide),数据注册表驱动。**文案层:逐页独写,不是换词替换**(逐页核对过 style-pages-en.ts cursive :22-96、gothic :149-200、small :201-252、migration-en italic :434-485、tiny :487-537)。**真正的重复风险在渲染后的输出网格(styleIds)跨页重叠**,Google 渲染后看到的是"同一工具换了标题"。

## 逐组判定(对应任务书第四阶段)

### 1. small-fonts vs tiny-text-generator vs superscript-subscript-generator — 意图重叠,🔴 需处理
- styleIds:small(style-pages.ts:88-89)与 tiny(:246-247)前 5 个样式完全相同;superscript(:253-255)与 tiny 重叠 9/10。
- tiny 页 FAQ 自认"small caps 是类似替代"(migration-en.ts:487-537)。
- 三页均为 200 且都在 122 未收录清单内。三页抢同一意图族 = 典型 cannibalization 信号。
- **建议**:保留 1 页为主页面(建议 tiny-text-generator,搜索量词族最强),superscript-subscript 差异化为"纯上下标"窄意图(styleIds 收窄到 superscript/subscript 2 个),small-fonts 差异化为"小型大写字母"窄意图(styleIds 收窄到 smallCaps/spaced/monospace);去掉互相包含的核心样式行。

### 2. cursive-fonts vs italic-text-generator — 意图有别,🟡 边缘共存
- styleIds 双向重叠 5 个(script/boldScript/italic/boldItalic/sansItalic,style-pages.ts:61-62 vs :240-241)。
- 搜索词确实不同(cursive vs italic),文案独占。
- **建议**:italic 页去掉 script/boldScript 两行输出;保留两页。

### 3. bold / gothic / upside-down / gaming 任务书重叠对 — ✅ 已合并,无需处理
- 已逐一线上核验 308 单跳。站内无双 URL 并存。

### 4. 所有 *-fonts 样式页 — 🟡 输出网格跨页重叠
- bold 含 italic(:73)、gothic 含 bold(:79)、cute 含 bubble/script(:106)、aesthetic 含 bubble/smallCaps/upsideDown(:95)。每页约 40% styleIds 与其他页重复。
- **建议**:统一规则——每页 styleIds 以本页主题样式为第一行,跨页共享样式最多保留 2-3 行;不是删页,是降重。

### 5. 平台页与游戏页 — ✅ 健康
- limits/compat/examples 逐平台独占(platform-pages-en.ts instagram :12-69 vs pubg :387-443 vs berry-avenue migration-en :194-253)。game 页是清晰的 hub+叶分层。无需处理。

### 6. Hub 页 /styles/ /platforms/ ×5 语 — 🔴 结构性低价值
- 正文 = 叶子页 h1/description 复用(hubs.tsx:62-75);platforms hub 的表格 = 叶子页 limits.slice(0,2) 逐字聚合(:124-132)。独有正文仅 ui-strings 各一段。5 个语言版本全部滞留未收录清单,与"目录页低价值"判定一致。
- **建议**:给两个 hub 各补一节独有正文(平台字符限制对比表 + 选型决策树;风格分类依据 + 场景推荐),或短期 noindex 降噪。倾向前者(补正文),因为 hub 有内链枢纽价值。

### 7. learn/ 9 篇 + 4 语 guide 子集 — ✅ 健康
- 主题互不重叠;es/de/pt-br/zh 为 en 底稿真翻译(段落一一对应、内链本地化,如 guides-es.ts)、无英文残留;slugParams 按翻译完备性过滤不会产出半成品页(handlers.tsx:23)。
- 未收录属域名级停滞,非内容问题,无需修改。

### 8. Trust/Legal ×12 — ✅ 无需处理
- Google 常态性不索引法务页;保持现状。

## 明确不做的事(对应审计原则)

- 不无差别合并 55 个 style 页:文案独占+意图可分,只做 styleIds 降重。
- 不为凑字数加正文:learn/guide 篇幅已达标。
- 不动 308、不动 sitemap、不动 hreflang(实测干净)。
