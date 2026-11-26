# 06 优化方案（待确认，未执行任何修改）

原则：本轮全部为**方案**；确认后才进入执行（07/08 报告随后补）。不改 URL/路由/canonical/业务逻辑；不虚构产品能力；数字沿用"约/未实测"纪律。

## P0（立即）

### P0-1 `/symbols/` 改造（最高性价比单页）
| 项 | 当前 | 建议 | 原因 |
|---|---|---|---|
| Title | `Symbols Copy and Paste — 388 Hearts, Stars & Wings` | `Text Symbols & Cool Symbols — Copy and Paste (388)` | 接住 text symbols / cool symbols 两个 500k 词根（KP ✅） |
| H1 | `Symbols to Copy and Paste` | 保留 | 与 T 语义一致即可 |
| 正文 | 分类只在客户端工具内 | **服务端分类锚点区**：18 类每类 1 个 H2（或 H3）+ 一句话 + 3-5 个代表符号（静态字符，非 JS 渲染）+ 每类锚点 id 互链 | 长尾 "heart/star/crown symbols copy and paste" 各有着陆文本；AI 可提取 |
| schema | WebApp+FAQ | 增 HowTo（已有 3 步）+ 面包屑 | 与全站对齐 |
| 内链 | 仅 styles hub "More tools" | platforms hub 增对应入口 + heart 页互链强化 | 修复游离问题 |

验收：view-source 可见 18 个分类标题与静态符号；T 更新；sitemap 含本页。

### P0-2 sitemap 233 vs 238 差异核对
- 动作：diff sitemap.xml 输出与注册表 locale×page 展开，找出缺失 5 条的原因（疑为 contentUpdated 口径或新页未进注册表）。
- 验收：差异清单 + 修复（若为代码问题，改动仅限 sitemap.ts 的枚举来源）。

## P1（本月）

### P1-1 `/blank-space/` 三字符对比表
新增 H2 "Which blank character to use"：表列 = U+3164(HANGUL FILLER)/U+2800(BRAILLE PATTERN BLANK)/U+3000(IDEOGRAPHIC SPACE) × 可见宽度/常见用途/平台风险。全部为 ✅已有事实，仅改排版。AI 引用对象 + "invisible character" 长尾承接。

### P1-2 平台页模板加 style-qualifier H2（可配置，非全 22 页强推）
先做 3 页：discord（SERP 软档 ✅）、twitter、whatsapp（+900% 风口）。每页 2-3 个 H2，如 "Bold fonts on Discord" → 内链 /bold-fonts/；内容全部复用现有风格页事实，诚实边界照抄。竞品 refont/postel 已验证该结构 ✅。

### P1-3 llms-full.txt 扩导出
llms.ts 导出范围加：指南正文 H2 段落 + symbols/blank-space 正文。纯导出逻辑，不影响页面。

### P1-4 `/platforms/` hub 加跨平台限制总表
22 页 limits 数据汇总成一张表（平台 × 名字/简介/状态字符数 × 可否装饰），数据已在 platform-rules.ts ✅，标"约"。hub 从 1 句变有引用资产。

### P1-5 zalgo 页加 "blurred text" 小节
50 词级 +900% 词族；诚实标注"Unicode 无真模糊，用密集组合符号近似"。不建新页。

### P1-6 es 语区 whatsapp 指南
guides-es.ts 加第 5 篇（cambiar/agrandar letras de whatsapp），复用 en whatsapp-fonts-guide 结构翻译+本地词形。

### P1-7 symbols/blank-space 面包屑 + 内链挂载
两页加 Breadcrumbs + BreadcrumbList JSON-LD；进 /styles/ hub "More tools" 已有 ✅，platforms hub P1-4 时顺带挂。

### P1-8 tiny-text ↔ superscript-subscript 映射裁决
动作（内容级，不动 URL）：sup-sub 页 title/H1 收敛主词为 `Superscript Generator`（独立 50k 词），tiny 页 title 去掉 "Superscript & Subscript" 改守 "Tiny Text Generator — Small Text"；两页互链声明分工。❓若 GSC 显示两页已各自独立排名，则仅补互链不换词——**11-23 基线数据出来后再定，本轮先挂起**。

## P2（下月）

| 项 | 页 | 内容 |
|---|---|---|
| P2-1 首页定义模块 | `/` | H2 "What is fancy text?" + 40 字直接答案（现有事实改写） |
| P2-2 风格页 about 扩段 | cursive/signature 等 | "Unicode vs CSS 实现"区分（smallcaps.app 范式）+ cursive 页"按字母浏览"锚点 |
| P2-3 signature/cursive download 意图段 | 2 页 | "打印/存 PDF"引导 + FAQ，明示不做图片导出 |
| P2-4 about 页 Organization schema | /about/ | Organization + 真实联系邮箱（不虚构人物） |
| P2-5 指南模板 FAQ 3→6、加 TOC | guide.tsx | 每篇从现有 PAA/autocomplete 题库补真问题 |
| P2-6 nickname 页"从名字生成" | /nickname-generator/ | 需产品确认（待确认标记：涉及工具交互改动，**未经授权不动业务逻辑**） |
| P2-7 contentUpdated 刷新流程 | site.ts | 建议改为构建时取 git 日期（小改动，需确认） |
| P2-8 platforms hub 美学分区联动 | symbols 页 | goth/cute/aesthetic 组合分区（二轮 P1-6） |

## 明确不做（维持纪律）
- 不建 graffiti/ascii-art 新页（观察）；
- 不做 PNG/下载承诺、广告；
- 不把 stylish（-90%）做任何主词；
- 不动 URL/canonical/hreflang 策略/多语言目录；
- 优雅↔coquette、dark↔chicano、heart↔symbols 等成组监控页**本轮零改动**，11-23 GSC 基线后裁决。

## 执行顺序建议（确认后）
1. P0-2 sitemap 核对（半天）→ 2. P0-1 symbols（1 天）→ 3. P1-3 llms-full（半天）→ 4. P1-1/1-7（1 天）→ 5. P1-4 hub 表（1 天）→ 6. P1-2 三页 qualifier（2 天）→ 7. P1-5/1-6（1 天）→ 8. P2 按需。
全部走 `cd sites/fontdrafts && vercel --prod --yes` 部署流程 ⚠️ 注意：部署源是本仓库根 src/（sites/fontdrafts 非独立副本，✅已核实），部署命令以记忆中的实际流程为准。

## 验收清单（执行后 08 报告逐项回填）
- 线上 view-source 逐页检查 T/H2/表格/JSON-LD；
- sitemap URL 数与注册表一致；
- vitest + typecheck 通过；
- 不新增 404/重定向链；
- GSC 11-23 基线照常产出，修改效果**只记录、不宣称**。
