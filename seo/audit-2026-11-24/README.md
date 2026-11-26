# 全站 28 项 SEO 质检报告（2026-11-24）

> **修复记录（2026-11-24 当天）**：P0 + 三项 P1 模板修复已完成并构建验证——
> ① symbols 元数据 388→动态计数（tools-en/guides-en/platform-pages-en 全部 8 处 388 收敛到 symbols-data，构建后全站 388 绝迹、title/desc/指南内文均显示 446）；② fancy-text-editor Title 61→51 字符；③ Meta desc ASCII 关键词前置（`withAsciiKeyword` helper 接入 slugMetadata，仅 EN；177 页 hero 图 alt 全部就位，0 缺失）；④ 3 张 >200KB 大图与 zh/de/pt-br 镜像页 desc 关键词**未处理**（遗留，见 §三/§四）。
> 重扫复核：RED1/RED5 维持 PASS，TITLE>60 归零，IMGS missing alt 172→0，desc>160 由 3→2（剩余两条为指南 P2 项）。

- **范围**：`out/` 静态导出 276 页（11-23 部署版），EN 62 根级 + /learn 22 + zh 44 + es 16 + pt-br 15 + de 15 + 杂项
- **方法**：客观项程序化扫描（`scripts/qc-sweep.mjs` + `scripts/qc-sim2.mjs`），主观项按 7 个模板簇代表页人工逐条评
- **数据**：`data/qc-report.json`（逐页指标）、`data/editorial-sim.json`（去 UI 相似度）、`data/text/`（276 页正文抽取）
- **裁决口径**：红线任一 FAIL → 不通过；<14/20 内容分 → 逐条整改；28/28 → 可发布；其余 → 修改后发布

---

## 一、总裁决

| 簇 | 页数 | 裁决 | 主要扣分 |
|---|---|---|---|
| EN 指南 /learn/*（22） | 22 | **可发布**（多数 26–27/28） | 无作者署名（E-E-A-T 1/2） |
| EN 风格页（aesthetic-fonts 等 ~40） | ~40 | **修改后发布**（~26/28） | hero 图 alt 空；Meta 花体字形开头 |
| EN 生成器/平台页 | ~15 | **修改后发布**（~26/28） | 同上两条模板问题 |
| /symbols | 1 | **不通过（元数据硬伤）** | Title+Desc 写死 388，正文 446 |
| /fancy-text-editor | 1 | **修改后发布**（25/28） | Title 61 字符超限 1 字符 |
| /christmas-fonts | 1 | **修改后发布**（26/28） | hero alt；图片意图缺口（已知） |
| zh 平台/工具页（20） | 20 | **修改后发布（偏整改）** | 每页编辑性正文仅 51–62 词 |
| zh 指南 zhinan（14） | 14 | 修改后发布 | hub 无 H2 分组；7 页 desc<50 字符 |
| es / pt-br 簇（各 15–16） | 31 | 修改后发布 | hub 页 136–166 词偏薄；Meta 模板问题同 EN |
| de 簇（15） | 15 | **修改后发布** | hub H1 未本地化（"Guides"）；仅 4 篇指南 |
| hub 页（/learn、zhinan、guia×3、styles、platforms） | ~9 | 逐条建议 | 薄内容+无 H2+EN hub 标题缺关键词 |
| about/contact/privacy/terms ×5 locale | ~20 | P2 批量小修 | desc<50、内链 1、无 JSON-LD（utility 页可豁免 schema） |

## 二、红线裁决（5 项 × 全站）

| 红线 | 结论 | 依据 |
|---|---|---|
| ① 关键词堆砌 | **PASS（2 个假象已甄别）** | `about` 7.25/500 是面包屑+H1 计数假象；`symbols` 12.71/500 是目录页分类名（"Hearts symbols open in tool" ×20），属结构性重复非堆砌，但锚文本去重列入 P2。EN 正文页全部 <6/500 |
| ② 内容重复度 | **PASS（重要甄别）** | 39 对页面 0.7–0.85 相似（zh/de/pt-br 模板页）**全部由共享工具 UI 贡献**：同一默认样例词（EN "sunset"、zh "清风徐来"）× 同一 30 行样式网格。剔除高频 UI 行后重算：**全部 276 页编辑性正文相似度 0 对 >0.4**。不构成 doorway/重复内容 |
| ③ 承诺与交付 | **PASS** | 抽查 title 承诺（underline/strike/frames、16字内、绕开重名）正文均有对应兑现节 |
| ④ 事实准确性 | **FAIL ×1：/symbols** | Title 与 Meta 写死 `388`，正文动态计数已是 `446`（388 应为 11-22 扩容前的旧数）。站内数字自相矛盾。另 home desc `182 styles` 与引擎一致 ✓。其余抽查（serif/TikTok yellow/Christmas 事实）均经 11-22 核实流程 |
| ⑤ AI 味 | **PASS** | 276 页 AI 陈词句式（"in today's digital"/"总而言之"/"look no further" 等 24 个模式）命中 **0** |

**唯一不通过 = /symbols（元数据数字过期）。修复指令见 §四-A。**

## 三、系统性发现（模板级，一处修改全站生效）

| # | 问题 | 影响 | 位置 |
|---|---|---|---|
| S1 | Meta Description 以**花体字形**开头（`ＡＥＳＴＨＥＴＩＣ`/`𝐁𝐨𝐥𝐝`/`🅒🅤🅣🅔`），ASCII 主关键词缺席 | 153/252 内容页 | style-page / platform-page 模板 metadata 函数 |
| S2 | hero 右侧装饰图 `alt=""`（`/ai/style-*.jpg`，aria-hidden 装饰写法） | 172 页 | fancy-text-tool / sections 模板。对 a11y 正确、对图片搜索是浪费 |
| S3 | zh 平台页编辑正文 51–62 词/页（EN 同模板 360–530，es/pt-br/de 300–475） | 20 页 | zh 平台页内容文件 |
| S4 | 3 张图 >200KB：instagram-bio 382KB、discord-guide 274KB、zh/decorated-nicknames 227KB | 3 页 | public/guides 等 |
| S5 | 样例词全站同一（sunset/清风徐来）→ 工具 UI 文本重复度推高 | 全工具页 | 引擎默认样例配置（已支持 per-page 覆盖，christmas 已用） |

## 四、修改指令

### A. /symbols（红线④，必须修）
- Title 元数据和 Meta 的 `388` 改为**构建时从 symbols-data 动态计数**（generateMetadata 内取数组长度），杜绝再次过期
- 顺手项：20 个分类链接锚文本全是「X symbols open in tool →」，改为「Hearts → / Crowns → …」变体

### B. 模板修复（P1，一次改全站）
1. **Meta desc**：首句改为 ASCII 关键词开头，花体字形作展示装饰放后段。模板句式：
   `Aesthetic font generator — ＡＥＳＴＨＥＴＩＣ vaporwave text you can copy and paste. 180+ styles, live preview, free.`
2. **hero 图 alt**：`alt=""` → `alt="Aesthetic font generator preview showing fullwidth vaporwave letters"`（每页用 style 名拼接；若保留 aria-hidden 则 SEO 收益为零，二选一）
3. **fancy-text-editor Title** 61→52：`Fancy Text Editor — Mix Fonts & Emoji, Copy & Paste`
4. **3 张大图**压缩到 <150KB（WebP 可再省 40%）

### C. zh 平台页簇（P1，20 页）
每页从 55 词补到 ≥150 编辑词，两个补充段（从 EN 母版压缩翻译，禁止机翻直出）：
- 「怎么用」场景段：昵称/签名/评论区三处各自的用法与限制（对应 EN 页 Where it works）
- 1 条本地化 FAQ（重名/审核/显示方框 三选一）

### D. hub 页（P1）
- `/de/anleitung`：H1 `Guides` → `Anleitungen`，Title 同步；指南 4→≥8 篇（优先翻译 EN 的 what-are-unicode-fonts / why-boxes-appear / name-length-limits / pick-your-style）
- `/learn` + `/zh/zhinan`：22/13 篇平铺列表 → 按 H2 分组（原理 / 平台规则 / 场景搭配 / 排障）
- `/learn` Title 加关键词：`Fancy Text Guides — Principles, Limits & Compatibility`（`/es/guia` `/pt-br/guia` 同步补一行导语到 ≥250 词）

### E. P2
- legal/about/contact（×5 locale）：desc 补到 ≥60 字符、各加 1 条内链；schema 可豁免
- zh 7 页 desc<50：`zh/bold-fonts`、`zh/cute-fonts`、`zh/small-fonts`、`zh/upside-down-text`、`zh/styles`、`zh/platforms`（后两个 Title 也过短，补到 ≥20 字符）

## 五、逐簇交付物（改后标题 / 开头100字重写 / 3 个补强）

### 1. /symbols
- **改后 Title**：`Text Symbols & Cool Symbols — Copy and Paste (446)`（数字动态注入）
- **开头 100 字（现状已合格，示范元数据同步后的微调版）**：
  > Browse 446 copy-paste symbols — hearts, stars, arrows, crowns, wings and kaomoji, organized in 20 categories. Search by name, click to copy, paste into your bio, nickname or message. Every character is standard Unicode: no sign-up, no app, works anywhere text does.
- **3 个补强**：
  1. 每个分类加「用法场景」一行（如 Wings→情侣名两侧、Lines→简介分隔线），信息增益对标竞品纯列表页
  2. 新增「组合公式」节：框体+名字+分隔线的 3 步拼装教程，衔接 HowTo schema
  3. 锚文本去重 + 分类页深度（现 20 类仅 4 样例/类，补到 8–10 样例提升长尾命中）

### 2. /fancy-text-editor
- **改后 Title**：`Fancy Text Editor — Mix Fonts & Emoji, Copy & Paste`（52 字符）
- **开头 100 字（重写示范，把独卖点前置到第一句）**：
  > Mix font styles inside one sentence: the Fancy Text Editor splits your text into blocks, styles each block differently — script greeting, bold name, upside-down punchline — and drops emoji between words. Copy the whole mix as plain text; it pastes anywhere Unicode goes.
- **3 个补强**：
  1. 加「3 个现成混排模板」一键载入（情侣名/游戏 ID/签名各一），把 P1 工具变成示范驱动
  2. FAQ 补「混排文本会被平台搜索收录吗」（代码位不同→搜不到，与 aesthetic 页 FAQ 呼应）
  3. P2 收藏联动上线后在此页加「从收藏导入」入口，形成工具闭环

### 3. zh 平台页簇（以 /zh/bilibili-fonts 为例，其余 19 页套用）
- **改后 Title**：现标题已好（`B站昵称字体生成器 — 16字内·绕开重名`），保留
- **开头 100 字重写示范（补场景深度，替换现 intro 第二段）**：
  > B站昵称上限约 16 字，热门普通名几乎被占完——花式字符是绕开重名最省事的办法：『官方吐槽』被占了，✧官方吐槽✧ 大概率还能用。下面输入即生成，星光框、流星框、花体一键复制，粘进「个人中心」的昵称设置即可；注意改名有冷却期，改前先把候选存收藏。
- **3 个补强（簇级）**：
  1. 每页补「哪里能用/不能用」平台专属细节（B站：弹幕建议普通文字；抖音：评论区支持但搜索失配）——EN 母版已写好，压缩搬运
  2. 每页 1 条本地化 FAQ + FAQPage schema（现 zh 平台页 FAQ 缺失）
  3. 样例词按平台换默认值（B站默认「一键三连」、抖音默认「上热门」），消掉 S5 的同质样例

### 4. /de/anleitung
- **改后 Title**：`Anleitungen — Grundprinzipien, Limits & Kompatibilität`；H1 `Anleitungen`
- **开头 100 字重写示范**：
  > Zierfonts sind keine Font-Dateien, sondern ganz normale Unicode-Zeichen. Hier stehen die Grundprinzipien, Zeichenlimits, Plattform-Regeln und Stil-Kombis — alles belegbar, nichts Versprochenes, das wir nicht prüfen können.
- **3 个补强**：① 指南 4→8 篇（优先 unicode-fonts/why-boxes/name-limits/pick-your-style）；② 每篇加一行「Für wen」定位；③ hub 底部加工具页交叉链接块（对齐 EN /learn 结构）

## 六、代表页 28 项评分明细

| 页面 | 红线 | 内容/20 | 技术/8 | 总分 | 裁决 |
|---|---|---|---|---|---|
| /learn/what-is-a-serif-font | PASS | 20 | 7 | 27 | 可发布 |
| /learn/yellow-font-tiktok | PASS | 20 | 7 | 27 | 可发布 |
| /christmas-fonts | PASS | 19 | 7 | 26 | 修改后发布（alt+已知图片意图缺口观察 CTR） |
| /aesthetic-fonts（风格页代表） | PASS | 19 | 7 | 26 | 修改后发布（S1/S2 模板修复） |
| /game-name-generator（生成器代表） | PASS | 18 | 7 | 25 | 修改后发布 |
| /fancy-text-editor | PASS | 19 | 6 | 25 | 修改后发布（title 61） |
| /symbols | **FAIL④** | 17 | 7 | — | 不通过 → 修复元数据后重审 |
| /zh/bilibili-fonts（zh 簇代表） | PASS | 13 | 6 | 19 | 整改（内容完整度/深度/FAQ） |
| /learn（hub） | PASS | 14 | 7 | 21 | 逐条建议（无 H2/标题缺关键词） |
| /de/anleitung | PASS | 12 | 6 | 18 | 修改后发布（H1 本地化+扩指南） |

共性技术扣分：S2 hero alt（-1 全站）、S1 desc 关键词（-1，153 页）、E-E-A-T 无作者署名（-1，全站；以 /about 方法论声明部分补偿——如需满分可给指南加统一编者署名块）。

## 七、可发布基线结论

- **不改可发**：EN 22 篇指南、home、EN 风格/生成器/平台页（S1/S2 属优化非阻断）
- **修复后重审**：/symbols（元数据数字，5 分钟修复）
- **修改后发布**：fancy-text-editor title、zh 平台页簇、de hub、hub 页结构、Meta/alt 模板项
- **建议排期**：S1+S2 模板修复（半天）→ symbols 数字（即时）→ zh 簇补内容（1 天）→ de hub 扩指南（半天，可并入下次本地化批次）
