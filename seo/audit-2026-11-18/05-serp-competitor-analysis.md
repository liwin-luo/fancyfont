# 05 SERP 与竞品差距分析

数据来源声明：
- ✅**已实测**：2026-11-08 二轮采集（24 查询真实浏览器 SERP、116 域名矩阵、67+29 站内容画像、5,808 autocomplete 词），原始数据 `keyword-analysis/data-2026-11-08/`
- ✅**已实测**：KP 18,135 词聚类（vol=分桶下界）
- 🔶**SERP 推断**：基于上述快照的结构性结论
- ❓**未验证**：2026-11-08 之后 SERP 变动、我们自己的排名（站点 24/24 查询前 10 缺席 ✅实测但仅截至 11-08）

## 1. 总体格局

✅实测结论（二轮）：
1. 头部词（fancy/cool font generator 族 8 查询）前 10 无我们域名——**正面战场放弃**，维持"主攻中尾+专页 EMD"路线。
2. 平台词 SERP 结构性软档：discord fonts #1=GitHub 主题页、#2=Reddit、#4=软件代理商；twitter fonts #1/#2=postpone.app（排期 SaaS）/refont.ai。**专一工具站缺位=真实进入空间**。
3. 薄页（200-800 词）能排进前 10 → 词可赢，拼信息增益必赢。
4. 竞品分层：EMD 专页型（copypastefont.net 4,440 词/40 H2）、平台纵深型（fontsgeneratorpro WhatsApp 3,616 词、refont.ai 20 篇博客飞轮）、SaaS 内容页（名次假象）、薄工具页（必输增益）。

## 2. 关键词 × 竞品 × 差距表

| 关键词 | SERP 常客（✅实测 best rank） | 竞品做法 | 我们差距 | 可执行机会 |
|---|---|---|---|---|
| fancy font generator（头部） | lingojam#1、textfancy#1、fontspace#2 | 老牌工具+海量样式虚标 | 不进前 10 | 不正面打；首页守品牌+copy and paste 词族 |
| discord fonts | GitHub#1、Reddit#2、redstaglabs#4 | 非工具站占位 | 有专页但缺 qualifier 锚点 | **进前 10 现实**：补 how-to-change/where-works/which-font 三段式 H2（对标 postel 结构）|
| twitter fonts | postpone#1、refont#2、postel#3 | SaaS 假象+refont 10-H2 | 新页刚上线 | 同上补 style-qualifier H2；不动 URL |
| whatsapp fonts | fontsgeneratorpro#1（3,616 词，双方法） | 内置代码法 vs Unicode 法专节 | en 指南已覆盖；es 缺 | 补 es guia whatsapp 指南；页内容加码（+900% 风口）|
| symbols copy and paste | hotsymbol#2、coolsymbol#3、fsymbols#4、symbolcombos#7 | 分类齐+组合装饰 | 分类不在服务端 HTML、T 缺词根 | **P0**：分类锚点+T 改造 |
| medieval font generator | copypastefont 的分区（无 EMD 专页） | 分区级覆盖 | ✅已建专页 | 建页完成，待权重；补 copy-paste 变体 FAQ ❓观察 |
| japanese/korean font generator | 仅 glyphy/gate2home 提及，无专页 | 无 EMD | ✅已建两页（en） | 建页完成；观察 GSC |
| cursive/calligraphy | textzy#2、kapwing#2、makecalligraphy（PNG/download 意图） | download 承接 | 无导图（诚实边界） | signature/cursive 页加"打印/存 PDF 引导"段落接 download 意图再导流 💡 |
| small text / superscript | smallcaps.app#6（1,460 词，"Unicode vs CSS"专业区分）、superscriptgenerator.org#9（868 词，实时计数卖点） | 信息增益范式 | tiny/sup-sub 两页相撞风险 | 先裁决内部映射（03 报告 §3），再补增益段落 |
| nickname generator | reedsy#2、nickfinder#5（随机列表） | 名字灵感站 | "从你的名字生成"输入模式缺 | 工具化指南公式，天然增益 💡 |
| free fire stylish name | mystylishname#7（3,176 词） | 激进内容 | es/pt 页已有、en 页有 | es `espacio para nombres free fire` 与 blank-space 互链 💡 |

## 3. 值得抄 vs 不值得抄

**值得抄（信息增益范式）**：
- smallcaps.app 的"Unicode 版本 vs CSS 版本"专业区分 → 我们各风格页的 about 段可加"为什么其他工具的实现不同"
- thecoolfont 的 "Where X Works, and Where They Don't" 诚实章节 → 平台页已有雏形，扩成 H2
- refont/postel 的 style-qualifier 多 H2 锚点结构
- copypastefont 的按风格分区（symbols 页分类锚点同思路）

**不值得抄**：
- 样式数虚标（400+/660+/50K+）——与我们"182 实测数"护城河冲突
- PNG/下载承诺、广告、注册墙——产品边界已明确不做
- 博客飞轮的量（refont 20 篇）——我们指南是精品路线，数量不追

## 4. 待验证清单

- ❓11-08 后 SERP 是否变动（建议下轮采集复测 24 查询）
- ❓我们各页实际排名（GSC 平均位置，11-23 基线报告）
- ❓es 语区 SERP 未采集（二轮只做了 en+es autocomplete）
- ❓PAA 板块覆盖率低，问题意图靠 autocomplete 代理（104 词）——不完整
