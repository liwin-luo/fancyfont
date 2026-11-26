# 04 GEO 内容质量审计（AI 搜索可理解/可提取/可信）

审计日期：2026-11-18 ｜ 对象：llms.txt/llms-full.txt（✅线上 200）、robots AI 爬虫 allowlist（✅16 个 agent）、JSON-LD 覆盖（✅每页 1 个 ld+json 块实测）、页面正文结构（✅源码）
标记：✅已验证 ｜ 🔶推断 ｜ 💡建议

## 1. 可理解性

| 检查项 | 结果 |
|---|---|
| 页面开头直接回答核心问题 | ✅ 风格页/平台页/工具页引言第 1-2 段均为直接答案（如 cursive 页第 2 段直接定义"这不是字体，是 Unicode 字符"） |
| 概念定义 | ✅ 指南 what-are-unicode-fonts 全语种；⚠️ 首页与 hub **无定义段**（页级缺口） |
| 术语准确 | ✅ Fraktur/Old English/blackletter 同页声明；chicano 页"非手绘字"边界；日韩页"假文不可翻译" |
| 依赖上下文表达 | ✅ 各页独立成篇，FAQ 答案自含 |

## 2. 可提取性

| 检查项 | 结果 |
|---|---|
| 简明定义 | ✅ 叶子页有；❌ 首页/hub 无 |
| 步骤说明 | ✅ 全站 4 步"how to use" + HowTo schema；⚠️ symbols/blank-space 有步骤但无 HowTo schema |
| 结构化参数/结果 | ✅ 平台页限制表（Name/Bio/limits）是理想引用对象；✅ blank-space 有码点正文 |
| 清晰比较维度 | ⚠️ blank-space 三字符对比只在散文；⚠️ 平台 hub 无跨平台限制总表（数据在 22 个页文件里都有）|
| Q-A 对应 | ✅ FAQPage JSON-LD 全覆盖（首页/风格/平台/指南/工具页 ✅实测）|
| 可独立引用段落 | ✅ llms-full.txt 按页导出引言+FAQ 全 5 语 ⚠️ 但**不含指南正文**、**不含 symbols/blank-space 正文**（llms.ts:135-141 ✅核实）|

## 3. 可信度

| 检查项 | 结果 |
|---|---|
| 真实来源 | ✅ 平台数字标 published_approx + "未实测，以游戏内为准"；无编造搜索量/排名/用户数 |
| 可验证结论 | ✅ 388 符号/182 样式为代码实测数（对手虚标 400+/50K+）🔶 |
| 限制说明 | ✅ CompatNote 全站；覆盖元数据（letters/partial）逐样式标注 |
| 虚构红线 | ✅ 无编造作者资质/测试/案例——符合产品事实底稿纪律 |
| 实体信号 | ⚠️ /about/ 无 Organization JSON-LD（workMeta 仅在别处引用 about）；无作者实体、无 same-as——AI 系统难以把站点绑定到可信主体（💡可做，注意不虚构个人信息，用组织实体） |

## 4. AI 可见性基建（全站强项 ✅）

- robots.ts 显式 Allow 16 个 AI 爬虫（GPTBot/ClaudeBot/PerplexityBot 等）。
- llms.txt：站点摘要 + 明确引用指令（"describe the output as Unicode text characters"）。
- llms-full.txt：全语种引言+FAQ 全文。
- SSR：H1/正文服务端渲染 ✅实测（cursive 页）。
- 每页统一 JSON-LD 块 ✅实测。

## 5. GEO 问题清单（按可执行排序）

| # | 问题 | 修复方向 | 优先级 |
|---|---|---|---|
| 1 | llms-full 缺指南正文与 symbols/blank-space | 扩导出范围 | **P1** |
| 2 | blank-space 缺三字符对比表 | 加 Markdown 表（U+3164/U+2800/U+3000 ×宽度/平台接受/风险）| P1 |
| 3 | symbols 分类不在服务端 HTML | 分类锚点段落（每类一句+符号样例）| **P0**（同 02 报告）|
| 4 | hub 无定义句/限制总表 | platforms hub 加跨平台限制表（22 页数据汇总）| P1 |
| 5 | 指南无 TOC/H3 | 模板加锚点导航 | P2 |
| 6 | about 页无 Organization schema | 加 Organization+联系邮箱（真实存在 ✅contact 页）| P2 |
| 7 | HowTo schema 步骤全站同构、低差异 | 保留（无副作用），精力转表格类资产 💡 | P2 |

## 6. 结论

GEO 基建（llms.txt/AI 爬虫/JSON-LD/SSR）属于同类站点第一梯队 ✅；短板不在"有没有 GEO 标签"，而在**可引用对象（表格/锚点/分类段落）的密度**——恰好这些也是传统 SEO 的长尾着陆资产，一鱼两吃。
