# Page Blueprint — /christmas-fonts/（圣诞样式专页）

- 日期：2026-11-22
- 对应 opportunity：`growth-engine/opportunities/validated/2026-11-22-christmas-fonts.md`
- 页面类型：样式专页（style page 模板，场景包装型，与 signature-font-generator 同型）
- 状态：**已实施并通过验证（2026-11-22）**——typecheck ✓ / next build ✓（277 页静态导出）✓ / sitemap 收录 ✓ / en hub 卡片收录 ✓ / 浏览器实测渲染 ✓。**未部署**（部署走仓库根 vercel --prod --yes，由用户执行）

## 实施差异记录（相对原蓝图）

1. **新增 CopyableExamples 组件**（`src/components/copyable-examples.tsx`，client）+ `extraSections.examples` 字段——实现蓝图 P1 的"预设短语"功能并升级为**一键复制 chips**（11 条 Merry Christmas + 6 条多语言祝福，全部由引擎真实生成，与预览渲染逐字一致）。这是对 SERP 全部竞品的直接增量：font-generator.com 只有图片、fancytexty 无成品短语、instafonts/c.r74n 是动态薄页，无人在圣诞专页组织"即点即复制"的成品祝福。
2. **新增"多语言祝福"区块**（Feliz Navidad / Joyeux Noël / Frohe Weihnachten）——SERP 前位无人覆盖的增量内容。
3. wrapper emoji 验证结论：🎄 双码元在 copy 产物中无隐藏空位问题（实测 DOM 与复制路径），保留 emoji 版（❄/🎄/✧）。
4. chips 渲染参数与生成器预览对齐（result-text text-xl + 正常字重）：数学字母区字符在粗体/小字号下会触发本机回退字体的中线伪影，与生成器卡片行为一致（站点既有渲染特性，非本页缺陷）。
5. 测试：vitest 48 测试中 45 过；3 个失败均为用户并行进行中的其他页面改动（stranger-things/horror/pokemon 的 description 超预算、berry-avenue/adopt-me 新增 zh 使旧断言过期），与 christmas 无关。

## 1. 页面定位

| 项 | 内容 |
|---|---|
| 页面名称 | Christmas Fonts（节日文本样式生成器） |
| URL 建议 | `/christmas-fonts/`（en 根路径，与其他样式页一致；sitemap 自动收录） |
| 目标用户 | 要在 Instagram bio/帖子、WhatsApp 消息、Discord、X、短信里发节日问候的普通用户 |
| 用户主要任务 | 把 "Merry Christmas" / 自己的祝福语变成节日感的 Unicode 样式文本，加上装饰，复制粘贴走 |
| 解决的问题 | 现有 SERP 前位要么是图片生成器（产物不能粘贴进社交平台），要么是无场景组织的薄页/动态预填页 |
| 与现有功能的区别 | 不是新样式引擎——是现有 180 样式的**场景化子集** + 圣诞专属装饰组合 + 节日符号组合引导 + 平台适配说明 |

## 2. 功能设计

| 功能 | 用户价值 | 输入 | 输出 | 优先级 |
|---|---|---|---|---|
| 节日样式生成器（模板现有能力） | 输入一次，预览全部节日向样式 | 文本 | script/boldScript/fraktur/boldFraktur/doubleStruck/circled/bubble/smallCaps/fullwidth/spaced 等实时预览 | P0 |
| 圣诞装饰组合（wrapperRows） | 一键套上 🎄/❄/✨ 框架 | 无（点击组合） | 如 `🎄𝓜𝓮𝓻𝓻𝔂 𝓒𝓱𝓻𝓲𝓼𝓽𝓶𝓪𝓼🎄`、`❄•̊꧂𝔐𝔢𝔯𝔯𝔶꧁•̊❄` | P0 |
| 预设短语快捷（PLANNED_FEATURE，可选） | 免打字直接复制成品 | 无 | "Merry Christmas"/"Happy Holidays"/"Feliz Navidad" 等常用祝福语按样式渲染的静态清单 | P1（若开发周期紧则砍） |
| 符号库引导 | 节日符号（❄✦❅ Candle 等）从 /symbols 取 | — | 跳转链接 | P0 |
| 乱码风险提示 | 平台兼容诚实说明 | — | 正文 + FAQ | P0 |

**注**：全部功能复用现有 style-page 模板能力（styleIds 筛选 + wrapperRows + 文案），唯一新开发点是 3 个圣诞 wrapper 组合与对应 i18n 标签。

## 3. 交互流程

1. 输入：页面顶部生成器输入框（placeholder: "Merry Christmas"——本页专属，其他页是 "Hello FancyFonts"）
2. 生成逻辑：现有引擎，styleIds 白名单过滤出节日向样式子集（script 系、fraktur 系、fullwidth、circled、bubble、smallCaps、spaced、doubleStruck）
3. 结果展示：样式网格（featuredStyleIds 置顶 script + fraktur 系）
4. 复制体验：现有单击复制
5. 装饰组合：wrapperRows 网格，点击套用当前输入文本
6. 重新生成：改输入框即时刷新（现有行为）
7. 错误处理：复用现有（空输入提示、超长提示）
8. 移动端：模板现有响应式，无新增

## 4. 差异化设计

- **竞品已做到**：font-generator.com 图片字体质量高但产物不可粘贴；fancytexty 有 Unicode 但无场景组织；instafonts/c.r74n 有 per-phrase 预填页但无适配说明
- **我们增加**：① 专一 copy-paste 意图（与 AI Overview 的 "Design vs copy-paste" 分化对齐）；② 圣诞装饰组合（前位无人做）；③ 平台适配诚实说明（沿用全站边界声明纪律）；④ 无障碍提示（screen reader 纪律）；⑤ 节日符号与样式页内互链（symbols 库真数据承接）
- **用户为什么用我们**：从输入到"可粘贴的成品祝福"一步完成，且明确知道哪些平台能用/不能用

## 5. 开发验收标准（交 Cursor）

1. `src/lib/style-pages.ts` SHARED 数组新增条目：
   - `slug: "christmas-fonts"`
   - `styleIds`: script, boldScript, boldItalic, sansBoldItalic, fraktur, boldFraktur, doubleStruck, circled, parenthesized, fullwidth, bubble, smallCaps, spaced（以 text-styles.ts 实际 id 为准核对）
   - `featuredStyleIds`: script, boldScript, fraktur, boldFraktur, fullwidth
   - `placeholder`: 五语节日问候（en "Merry Christmas"；es "Feliz Navidad"；pt-br "Feliz Natal"；de "Frohe Weihnachten"；zh "圣诞快乐"）
   - `wrapperRows`: 3 行——`{ left: "🎄", right: "🎄", label: "christmasTree" }`、`{ left: "❄", right: "❄", label: "snowflake" }`、`{ left: "✨", right: "✨", label: "sparkleBorder" }`（⚠️ emoji wrapper 是否渲染为单字符组合需验证——emoji 是双码元，若 copy 体验异常则改用纯 Unicode：🎄→❆/✦/❋，验收时以复制粘贴产物无隐藏空位为准）
   - `related`: ["cursive-fonts", "gothic-fonts", "aesthetic-fonts", "fancy-numbers", "symbols", "blank-space"]
2. `src/lib/ui-strings.ts`：`wrapperLabels` 类型与五语词条新增 `christmasTree`/`snowflake`/`sparkleBorder` 三键
3. `src/lib/hubs.ts`：STYLE_GROUPS 的 script 组加入 "christmas-fonts"（或按实际主题归组，与现有分组语义一致即可）
4. `src/lib/content/style-pages-en.ts`（首版仅英文，其余语言后续按指引翻译）：新增 "christmas-fonts" 条目，内容用本文档配套 SEO 草稿（`growth-engine/seo-content/en/2026-11-22-christmas-fonts-content.md`）
5. `npm run build` 通过；`/christmas-fonts/` 在 dev 下可访问，生成器/装饰组合/复制功能工作正常
6. sitemap 自动收录（现有迭代器覆盖 stylePages，无需改 sitemap.ts）
7. 验收自测：复制 `🎄` wrapper 产物粘贴到纯文本编辑器，确认首尾无多余空位/断行

## 6. 上线后动作（人工）

- GSC 请求编入 + IndexNow 推送（季节窗口关键路径）
- 从 /symbols、/styles 相关页、首页 footer/hub 检查内链是否按 blueprint 第 7 节生效
- 12-26 后记录一次 GSC 数据回填到本文件
