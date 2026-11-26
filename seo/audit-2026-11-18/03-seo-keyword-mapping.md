# 03 关键词与页面映射审计

审计日期：2026-11-18 ｜ 数据来源：KP 18,135 词聚类（`keyword-analysis/clusters-master-final.csv`，vol=分桶下界）、autocomplete 5,808 词（二轮）、GSC 8 天窗口（`gsc-2026-11-04/`）
标记：✅已验证 ｜ 🔶推断 ｜ 💡建议 ｜ ❓待 GSC

## 1. 映射主表（核心页 × 头部词 × 意图）

| 页面 | 核心词（vol 分桶） | 次级词族 | 意图 | 页面承接判定 |
|---|---|---|---|---|
| `/` | fancy fonts / fancy text / font changer / cool fonts / copy and paste fonts（各 500k） | fancy 词族 +900% | 工具（头部） | ✅ 主词正确；不正面打 lingojam 等品牌簇 |
| `/symbols/` | text symbols / copy and paste symbols / cool symbols / heart copy and paste（各 500k） | 星星/箭头/音符各 50k | 信息+工具 | ⚠️ **T 未覆盖 text/cool symbols 词根**，最大映射缺口 |
| `/blank-space/` | invisible character / blank space（500k） | invisible character copy and paste 50k | 工具 | ✅ 双词根已在 T |
| `/cursive-fonts/` | cursive font generator（500k）；cursive 簇 6.76M | script/handwriting/calligraphy 各 50k | 工具 | ✅ T 已覆盖 script；calligraphy 小节待补 💡 |
| `/bold-fonts/` | bold text/font generator（500k×6，簇 3.51M） | linkedin bold 5k | 工具 | ✅ T/H1 已统一 |
| `/gothic-fonts/` | gothic font generator / old english font generator（各 50k） | blackletter/fraktur/medieval 各 5k | 工具 | ✅ T 含 Old English；同义词段已有 |
| `/medieval-fonts/` | medieval font generator（50k） | copy and paste/free/online 变体 | 工具 | ✅ 二轮 P0 缺口已建页 |
| `/styles/heart-font-generator/` | heart font generator；heart copy and paste（500k） | heart symbol copy paste（500k→**归 symbols**）❓ | 工具 | ⚠️ 与 /symbols/ 分守"装饰组合 vs 单符号"边界，GSC 裁决 |
| `/platforms/instagram-fonts/` | instagram fonts / ig fonts（500k） | fonts for instagram bio 50k | 场景工具 | ✅；bio 词族已内链指南 |
| `/platforms/whatsapp-fonts/` | whatsapp font（50k, **+900%**） | whatsapp font format 5k **+9900%** | 场景工具 | ✅ 页在风口；**内容投入应加码** 💡 |
| `/platforms/discord-fonts/` | discord fonts（500k）/ generator 50k | font changer 5k | 场景工具 | ✅ SERP 软档（#1 GitHub/#2 Reddit）🔶 |
| `/platforms/twitter-fonts/` | fonts for twitter（50k） | twitter font generator bold/tiny | 场景工具 | ✅ 已建页；qualifier 锚点缺（同 #5 问题） |
| `/styles/signature-font-generator/` | handwritten signature generator（50k） | signature download/png 变体 | 工具 | ✅ 已建页；download 意图段落缺 💡 |
| `/styles/superscript-subscript-generator/` | superscript/subscript generator（各 50k） | — | 工具 | ✅ 已建页；⚠️ 与 tiny-text-generator 近重复（见 §3） |
| `/platforms/minecraft-fonts/` | minecraft font generator（50k） | — | 场景工具 | ✅ 已建页（且角度差异化："哪里真的能用"，符合 Minecraft 固定字体事实） |
| `/styles/decorated-nicknames/`(zh) | nickname generator（500k）但 SERP=起名站 | fancy name maker 500k +900% | 工具（zh 场景） | en 侧由 `/nickname-generator/` 承接 ✅ |
| es 首页 | letras bonitas（5M） | letras raras 50k | 工具 | ✅ T 已用本地词形（handlers.tsx:235 已核） |
| pt 首页 | letras diferentes（5M） | fontes para instagram 500k | 工具 | ✅ T 已用本地词形（handlers.tsx:240 已核） |
| `/learn/` ×16 | question 簇 104 词 + how-to 长尾 | — | 信息 | ✅ 选题正确；FAQ3 条待补 |

## 2. 无对应页面的剩余关键词

| 词族 | 量级 | 判定 | 依据 |
|---|---|---|---|
| graffiti font generator | 50k | 💡暂缓（P1 观察页） | content-gaps 列 P1；Unicode 近似需诚实标注，二轮 SERP 有 graffiti-generator.art 占位 |
| ascii art generator | 50k | 💡暂缓 | 内容型页面，与现模板不同构，成本高 |
| blurred text generator | 50k +900% | **并入 zalgo 页小节**（不建页） | ✅仍是缺口，本轮 P1 |
| linkedin/snapchat/telegram/pinterest fonts | 5k | 并入平台相近页段落 | 不建页 ✅维持原判 |
| es whatsapp 指南 | es 词表高频 | **补 es guia 第 5 篇** | 二轮 P1-7 |
| `is font generator safe` 等 question 词 | 5k | /learn 新题候选 | 二轮 P1-9 |

**刻意不建页清单维持有效**（印度靓号/tattoo/logo/Docs 排版等异意图，clusters 已隔离 ✅）。

## 3. 意图重叠裁决表（蚕食风险分级）

| 页组 | 重叠点 | 当前文案分化 | 裁决建议 |
|---|---|---|---|
| gothic ↔ medieval ↔ dark ↔ chicano | 同用 fraktur | ✅ 标题+FAQ 已路由；medieval 为新独立 EMD | 四页成组监控 ❓；11-23 GSC 复查 |
| tiny-text ↔ superscript-subscript | sup/sub 双词近同 | ⚠️ tiny 标题已含 Superscript&Subscript，与独立 sup-sub 页直接相撞 | **本轮最明确的候选冲突**：建议 sup-sub 页主词改攻 "superscript generator"（50k）独立词，tiny 页退守 "tiny/small text"；或评估 tiny 页收编（🔶需 GSC 展示数据，11-23 后裁决） |
| cursive ↔ signature ↔ elegant | script 字母表共用 | ✅ 意图分层清楚（手写体/署名/优雅） | signature 补 download 段即可 |
| nickname-generator ↔ cool-font-generator ↔ game-name-generator | 通用起名意图 | ⚠️ 三页 title 语义相近 | 已按"字体/风格/游戏字段"分化；待 GSC |
| zalgo ↔ crazy-font | crazy title 显式含 zalgo 词 | ✅ crazy 主词是"混搭"，可接受 | 维持 |
| heart ↔ symbols | 心形 500k 双词根跨页 | ✅ 散文已互路由 | symbols 页补分类锚点后重新观察 ❓ |

## 4. 结论

1. 关键词分配体系整体健康：77 slug 无空挂页、无 T/D/H1 缺失（✅全量核）。
2. **最大单点缺口 = /symbols/ 的 T 与服务端分类锚点**（放弃 3 个 500k 词族）。
3. **最明确的潜在蚕食 = tiny-text vs superscript-subscript**（唯一标题级正面相撞）。
4. KP/竞品二轮的 6 个 P0 缺口页已全部落地 ✅；剩余机会集中在**段落级补强**而非新 URL——符合"不为关键词无限增 URL"原则。
