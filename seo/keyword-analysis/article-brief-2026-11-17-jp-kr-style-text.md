# 文章 Brief — Japanese & Korean Style Text 指南（每周 SEO 文章 #1，2026-11-17）

## 主题/受众/语言/市场
- 主题：日文/韩文风格文字（fake text）是什么、能干什么、不能干什么
- 受众：想在 bio/昵称里用日韩风文字的英文用户（Instagram/TikTok/Discord/游戏）
- 语言/市场：en；URL `/learn/japanese-korean-style-text/`

## 用户任务与主意图
- 任务型：把文字变成日/韩风格并复制粘贴（主查询 `japanese font generator copy and paste`、`korean font generator`）
- 信息型：这是真日语吗 / 日韩人能读吗 / 为什么显示方框 / 哪些平台支持 / 怎么反查（PAA 集群）

## 新建/刷新及理由
- 新建 learn 指南。工具页 `/japanese-font-generator/`、`/korean-font-generator/` 已有，但SERP（2026-11-17 实测）信息型意图零指南供给：`how to make text look japanese` 前 10 全是工具薄页，无任何页面系统解释四种意图差异 + 平台兼容矩阵。

## 信息增益点（竞品全部缺失）
1. 四种意图同页拆解：Unicode 假文 vs 真字体下载(TTF) vs 渲染图片(PNG) vs 假词生成(命名)——SERP 混排无页面解释
2. "日韩人能不能读懂"系统回答：片假名=音译可读出；jamo 形近=读不出；fullwidth=宽体拉丁可读——根因解释
3. 平台兼容矩阵表（竞品只罗列平台名，无 ✅/⚠/❌ 对照）
4. 反查场景：`what does this japanese writing say`（autocomplete 真实疑问）零供给
5. vertical / tattoo / spaces / PNG 子需求诚实解答

## 主 URL 与现有相关 URL
- 主：/learn/japanese-korean-style-text/（新）
- 辅：/japanese-font-generator/、/korean-font-generator/（工具，承接操作）
- 相关：/aesthetic-fonts/、/symbols/

## 关键词映射（本篇子集）
| 查询/问题 | 意图 | 承接 | 说明 |
|---|---|---|---|
| japanese font generator copy and paste | 任务 | /japanese-font-generator/ + 本文 §2 | 工具主承接 |
| korean font generator copy and paste | 任务 | /korean-font-generator/ + 本文 §3 | 工具主承接 |
| how to make text look japanese | 信息 | 本文（主目标） | SERP 全工具页，零指南=最大缺口 |
| is this real japanese / can japanese people read it | 信息 | 本文 §4 | PAA，竞品一句带过 |
| what does this japanese writing say | 信息 | 本文 FAQ | autocomplete 真实疑问，零供给 |
| does japanese writing have spaces | 信息 | 本文 §6 | autocomplete |
| japanese/korean font generator vertical / tattoo / png | 任务/信息 | 本文 §6 | 诚实边界+替代法 |
| why does japanese text show boxes | 排错 | 本文 §5 | 联动 why-boxes-appear 指南 |

## 证据台账（全部实测/源码可核）
| 主张 | 证据 | 日期 |
|---|---|---|
| sakura→サクラ、hello→ヘルロ、促音 sakka→サッカ | 本站引擎 src/lib/text-styles.ts KATAKANA_ROMAJI_MAP（Hepburn 音译表） | 2026-11-17 读源码 |
| sarang→ㅅㅏㄹㅏㄴㄱ（形近不可读） | KOREAN_JAMO_MAP（按形状选字母） | 同上 |
| fullwidth=U+FF21/FF41 宽体拉丁 | text-styles.ts fullwidth transform (fromAlphabet 0xff21/0xff41) | 同上 |
| SERP 前 10 结构/竞品画像 | 研究 agent 实测（DDG/Bing 端点+Google autocomplete API），详见对话报告 | 2026-11-17 |
| PAA 问题清单 | 竞品 FAQ 原题 + autocomplete 疑问变体（高置信标注） | 2026-11-17 |

## 图像计划（真实渲染，非 AI 生成——字形即证据）
| 图 | 做法 | alt |
|---|---|---|
| hero：三种风格对照表（sakura 三行） | HTML 真实 Unicode → Chrome 截图 1200×675 | real Unicode output for sakura in katakana, hangul-look-alike and fullwidth styles |
| §4 配图：可读性对照（katakana 可拼读 vs jamo 形近不可读 vs fullwidth 可读） | 同上 | readability comparison of the three styles |

## 内链矩阵
- 本文→/japanese-font-generator/、/korean-font-generator/（正文+relatedTools）
- 本文→/learn/why-boxes-appear/（§5 排错联动）、/aesthetic-fonts/（vaporwave 关联）
- 反向：两工具页 appearOn 注册本文（related guides 卡片）
- 发布后：sitemap 自动收录；GSC 提交单 URL

## 授权与发布条件
- 用户已在自动化指令中授权全流程（研究→写作→部署→汇报）；部署走本地 CLI vercel --prod
- 无高风险主题（需母语者审校的翻译主张均已按"音译非翻译"诚实边界表述）
