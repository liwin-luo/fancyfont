# A 类候选(建议立项池)— 2026-12-10 轮

> 评分公式依总案 STEP 4:每指标 1-5 分,Score = Σ(指标/5 × 权重 ×100)。权重:需求 25/趋势 15/SERP 竞争 20/实现 15/用户价值 15/相关性 10。
> **前置约束:新页冻结至 12-10 检查点。`seo-ops/GSC_HISTORY/` 仍无新导出(12-10 核查),依 WEEKLY_PLAN OBS-1 纪律,冻结无法凭数据解除——以下全部为建议,开发须用户拍板并决定冻结处置。**

---

## A1. /font-changer/ — 90/100(P0)

| 指标 | 分 | 依据 |
|---|---|---|
| 搜索需求 | 5 | font changer 500k + font changer text 50k + copy and paste 5k = 555k,Low comp(KP 2026-11-08,VERIFIED) |
| 趋势 | 3 | KP three_mo/yoy=0:快照期无变化信号(UNAVAILABLE 语义,不高估不唱衰) |
| SERP 竞争 | 4 | 全工具页,小域名(searchvector.io)在列;但 EMD 站 fontchanger.net 霸 #1(12-10 Google 实查) |
| 产品实现 | 5 | 182 样式引擎+首页工具组件直接复用 |
| 用户价值 | 5 | 通用型换字器,跨平台通用 |
| 相关性 | 5 | 核心业务正面 |

- **意图**:输入→实时转换→复制粘贴(与首页同型,changer 框架差异化:强调「粘贴进 bio/昵称/评论」场景)。
- **风险与裁决项**:
  1. 与首页(fancy font generator 族)及 /cool-font-generator 意图相邻 → 须先做 keyword-url-map 裁决:独立页 vs 先 UPDATE cool-font-generator 吞词。SERP 显示 Google 对两类词分别返回专用页(fontchanger.net vs picsart font generator),独立页有先例;但若用户偏好保守,可先走 UPDATE 路线观察 GSC。
  2. TDK 须避免与首页 title 重复(duplicate title 红线)。

## A2. /star-symbols/ — 83/100(P0)

| 指标 | 分 | 依据 |
|---|---|---|
| 搜索需求 | 4 | star text 50k + copy paste 5k + copy 500 ≈ 55.5k,Low comp(KP,VERIFIED) |
| 趋势 | 3 | UNAVAILABLE(同上纪律) |
| SERP 竞争 | 5 | 9 结果全小符号站(piliapp/symbolcopy/symbolonly 等),零权威(12-10 Google 实查) |
| 产品实现 | 4 | symbols 库 Stars 分类已存在;新页=词族模板(样式/组合/FAQ) |
| 用户价值 | 4 | 符号列表+一键复制+与 182 样式组合 |
| 相关性 | 5 | symbols 业务线核心延伸 |

- **意图**:符号列表复制(非转换器、非字体文件)。
- **谱系**:同族 sparkle text(5 词无页)、flower/crown/bow/heart text → symbols 体系可批量承接;本期先做 star(体量头词),其余候观察。
- **风险**:总案 §13.3 红线「只有几个符号和一段简介禁止发布」→ 页面须含库内真实组合、用法场景(昵称/bio/签名)、兼容性说明、FAQ;与 /symbols 互链(symbols 侧加入口)。
- **替代方案**:仅 UPDATE /symbols(深化 Stars 板块+FAQ)——成本低但难以为 "star text" 排名(hub 页 title/scope 不匹配),列为备选。

## A3. /snapchat-fonts/ 平台页 — 81/100(P0-P1)

| 指标 | 分 | 依据 |
|---|---|---|
| 搜索需求 | 3 | snapchat font changer 500 + generator 500(KP)+ 8 个满额联想词(snapchat fonts copy and paste/style 等,2026-12-10 实抓) |
| 趋势 | 3 | UNAVAILABLE |
| SERP 竞争 | 5 | 清一色小域名生成器,无强权威,纯工具意图(12-10 Google 实查) |
| 产品实现 | 5 | 平台页工厂第 24 页(现有 23 个平台页模式直用,含 per-platform 风格组合) |
| 用户价值 | 4 | Snapchat 无原生字体切换,粘贴是唯一路径 |
| 相关性 | 5 | 平台线标准延伸 |

- **风险**:低。注意与现有平台页互链结构(PLATFORM_GROUPS chat 组)。

## A4. /new-year-fonts/ 季节页 — 82/100(P0,窗口约束)

| 指标 | 分 | 依据 |
|---|---|---|
| 搜索需求 | 3 | KP 主表无该族(11-08 后新出现=UNVERIFIED 体量);联想满额 10 条(happy new year font/style/copy paste/generator…,2026-12-10 实抓) |
| 趋势 | 5 | 季节确定性:距 12-31 约 21 天,与 christmas 同型峰值 |
| SERP 竞争 | 3 | 文件站占主导,Unicode 切片 instafonts.io #3(12-10 Google 实查) |
| 产品实现 | 5 | christmas-fonts blueprint 直用(样式+成品祝福 chips+装饰组合) |
| 用户价值 | 5 | 节日祝福复制即用 |
| 相关性 | 5 | 场景包装型先例(signature/christmas) |

- **意图差异裁决**:title 锚 "font style/copy paste" 变体,不做字体文件页;成品 chips 直接满足 "new year text for friends/girlfriend" 祝福意图。
- **风险**:1) SERP 文件意图占比高于 christmas(christmas #1 是图片站,新年是字体文件站群)→ CTR 预期下调;2) 窗口 21 天,须拍板后立即排产;3) 常青化(title 不写年份,christmas 同例)。

## A5. /y2k-font-generator/ 风格页 — 78/100(P1)

| 指标 | 分 | 依据 |
|---|---|---|
| 搜索需求 | 3 | y2k font generator 5k + copy and paste 500,均 yoy +900%(KP,VERIFIED) |
| 趋势 | 4 | +900% YoY 为 KP 真实字段(VERIFIED) |
| SERP 竞争 | 4 | Unicode 切片 4 席小域名(fontstyle.app #1/gigaglitters #2/instafonts #4/wpmanagify #9);logo/文件站占其余 |
| 产品实现 | 5 | fullwidth/spaced/vaporwave 装饰已在引擎(182 样式) |
| 用户价值 | 4 | 风格垂直场景 |
| 相关性 | 4 | 与 /aesthetic-fonts 存在词面交叉,须分流设计 |

- **意图差异裁决**:y2k 独立意图(aesthetic 之下细分风格,SERP 独立返回),独立页有依据;互链 aesthetic↔y2k↔vaporwave。

---

## 批量建议与优先顺序(若全部获批)

A4(窗口最紧)→ A1(体量最大)→ A2 → A3 → A5。任何一批开发前须:keyword-url-map.csv 增补(总案 §7.2 六规则)+ QC 跑 scripts/qc-sweep.mjs + 冻结解除拍板。
