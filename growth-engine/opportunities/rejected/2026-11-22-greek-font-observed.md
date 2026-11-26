# Opportunity（观察池）— /greek-font-generator/（2026-11-22）

- 来源：用户浏览时见到 "greek font / 希腊字体" 联想词，当日快速验证
- 判定：**真实需求但 SERP 已被专门页占据 → 暂不建页，观察池**

## 证据（REAL_DATA）

| Keyword | Volume | 现映射 |
|---|---|---|
| greek font generator | 5000（Low comp） | 首页（弱承接） |
| cursive greek font | 500 | /styles/cursive-fonts |
| ancient greek font generator | 500 | 首页 |
| greek font generator copy and paste 等 50 级 | 各 50 | — |
| greek letters copy and paste（a to z / bold / alphabet 族，autocomplete） | 未入 KP | — |

意图拆分：Unicode 复制粘贴（真）+ 设计/Word/Canva（异意图）+ "to english"（翻译意图，异类）。

## SERP（2026-11-22 实查，greek font generator copy and paste）

前位几乎全是**专门页**：greekalphabetletters.com（EMD 生成器）、fontsgenerator.io/greek、textkits.org（双条）、cursivegeneratorai.com/greek-font-generator、texttofont.com/greek-font-generator、glyphy.io 希腊字母库、typegreek.com、greek.typeit.org。仅 creativefabrica 是设计异意图。

## 与 christmas 的对比（为何裁决不同）

| | christmas | greek |
|---|---|---|
| 头词量 | 5k | 5k（相当） |
| SERP 专门页 | 无强 Unicode 专页（#1 是图片站错配） | **6-8 个专门页在位** |
| 我们的增量空间 | 结构性空白 | 需正面打赢一群 EMD |
| 季节窗口 | 有（12-25） | 无 |

## 若未来重启的路径

引擎缺 Greek 样式——补一个 `greekLookalike`（fromLetterMap 形近映射 a→α b→β g→γ…，partial coverage，同 koreanJamo 模式）+ 诚实"形近非翻译"边界（korean 页先例）+ /symbols Greek 分类双向内链。低成本，但排期在 christmas/birthday 之后。
