# 文章 Brief — Blank Space / Invisible Character 指南（每周 SEO 文章 #2，2026-11-20）

## 主题/受众/语言/市场
- 主题：空白字符（blank space / invisible character）机理、选字符、逐场景用法与排障
- 受众：想要空白 bio/空消息/隐形昵称的英文用户
- URL：`/learn/blank-space-copy-paste/`（en）

## 用户任务与主意图
- 任务型：`blank space copy and paste`（500k 头词）、`invisible character copy paste`、`blank space copy paste instagram`
- how-to 型：`how to send blank message on whatsapp/discord/...`（9 平台变体）、`invisible name discord/free fire/tiktok`
- 排错型：粘贴被删、显示方块、名字已占用仍报错

## 新建/刷新及理由
- 新建 learn 指南。工具页 `/blank-space/` 已有（3 字符 + 诚实边界），但 2026-11-20 SERP 实测：`invisible character copy paste` 前 10 全是工具薄页（仅 textavia/emptychar 中深，均拒绝逐平台写）；wikiHow 连 WhatsApp 空消息专页都没有。逐平台教程 + 字符机理 + 排障矩阵 + 风险四维度全空缺。

## 信息增益点（竞品缺失）
1. 字符机理系统解释：U+3164（有宽度、算字母）vs U+200B（零宽、格式控制）vs U+2800（有宽度、符号）vs U+0020（被 trim）在字段校验/trim/渲染上的差异——从 Unicode 类别讲"为什么"
2. 选字符决策表（竞品只有 textavia 一张对照表，无"为什么"）
3. 逐场景排障矩阵（粘贴无效/方块/名字已占用/字数不匹配）
4. 风险诚实化：Free Fire 封号为社区传闻级别（如实标注未经证实）、IG bio 政策无明文——竞品零讨论
5. question intent 权威供给（wikiHow 404 证明空缺）

## 主 URL 与现有相关 URL
- 主：/learn/blank-space-copy-paste/（新）
- 辅：/blank-space/（工具承接操作）、/symbols/（零宽字符所在库）

## 关键词映射（本篇子集）
| 查询/问题 | 意图 | 承接 | 说明 |
|---|---|---|---|
| blank space copy and paste / invisible character copy paste | 任务 | /blank-space/ + 本文 | 工具主承接 |
| how to send blank message on whatsapp/discord | how-to | 本文 §3 | 平台细分变体 9 个 |
| invisible name discord / free fire / tiktok | how-to | 本文 §3 | 逐场景 |
| blank space copy paste instagram / blank bio | how-to | 本文 §3 | 需求与供给错配 |
| why is my blank space deleted / shows as box | 排错 | 本文 §4 | 排障矩阵 |
| 零宽 vs 有宽度空白区别 | 定义 | 本文 §1 | 最大增益点 |

## 证据台账
| 主张 | 证据 | 日期 |
|---|---|---|
| U+3164/U+2800/U+3000 三字符行为 | 本站 src/lib/blank-space.ts（BLANK_KINDS + 宽度注释） | 2026-11-20 读源码 |
| SERP 前 10 结构、竞品深度 | 研究 agent 实测（autocomplete API 全采成功；Bing 长尾漂移，低置信部分已标注） | 2026-11-20 |
| PAA 问题清单 | 竞品 FAQ 原题 + autocomplete 疑问变体 | 2026-11-20 |
| Free Fire 封号传闻 | 社区传闻级别，文中如实标注"未经证实"，不写成事实 | 2026-11-20 |
| wikiHow 无 WhatsApp 空消息专页 | agent 实测 404 | 2026-11-20 |

## 图像计划（真实 Unicode 渲染）
| 图 | 做法 | alt |
|---|---|---|
| hero：空白字符对照表（5 字符 × 宽度/计数/用途） | HTML 真实字符 + Chrome 截图 1200×675 | comparison table of five blank Unicode characters |

## 内链矩阵
- 本文→/blank-space/（正文+relatedTools）、/symbols/（零宽字符）、/learn/name-length-limits/、/learn/why-boxes-appear/（方块联动）
- 反向：appearOn 注册 "blank-space"（工具页 related guides 卡片）
- 发布后：IndexNow 提交新页 + /blank-space/ + /symbols/

## 授权与发布条件
- 自动化指令授权全流程；部署仓库根 `npx vercel --prod --yes`
