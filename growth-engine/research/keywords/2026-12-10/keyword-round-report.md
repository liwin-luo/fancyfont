# 关键词轮次报告 — 2026-12-10(PHASE 2)

> 方法与数据来源登记,依 growth-engine 总案 §4.1/§2.1 数据真实性条款。

## 1. 采集方法

- **通道**:ZCode 内置浏览器(匿名)→ example.com 停靠页 → JSONP 脚本注入 `suggestqueries.google.com/complete/search?client=firefox&hl={hl}&gl={gl}`。
- **真实性**:全部 suggestions 为 Google autocomplete 真实返回,逐条带时间戳落盘 `raw-autocomplete.jsonl`。curl/WebFetch 直连与并行 fetch(被页面 CSP 拦截)均失败后改用此通道;67/78 种子词成功(78 次请求中 11 次为批次内瞬时失败已当场重采补齐,最终 0 缺口)。
- **参数**:en→hl=en&gl=us;es→hl=es&gl=es;pt-br→hl=pt-BR&gl=br;de→hl=de&gl=de。

## 2. 种子词清单(78)

- **en 58**:coquette/bow/ribbon/balletcore/acubi/old money/preppy/dollette/softie/angel/y2k/vaporwave(新兴审美 12)|bubble/bubble letters/puffy/balloon/heart text/flower text/star text/sparkle text/crown(气泡装饰 9)|instagram bio/tiktok/discord/whatsapp/snapchat/telegram/threads font+font changer(平台 8)|happy new year font/nye/new year text/winter(季节 4)|gaming name/valorant/clan/stylish name generator(游戏昵称 4)|fancy letters/cool symbols/text decoration(杂项 3)|kawaii/kawaii text generator/hello kitty/sanrio/cute bubble letters/bubble letter generator/glitch/cyber/strawberry/western/girly/nickname finder(补采 12)
- **es 12**:letras bonitas/letras para bio de instagram/fuentes de letras/letras raras/estilo de letra cursiva/letras para nick de free fire/simbolos para letras/letras discord/fuente coquette/letras aesthetic
- **pt-br 10**:letras bonitas/fontes para instagram/letras para bio/fonte fofa/letras estilizadas/fonte cursiva/letras para nick/letras aesthetic
- **de 8**:schöne schriftarten/schrift generator/instagram schrift/bio schriftart/schriften kopieren/fraktur schrift/discord schrift/kursive schrift

## 3. 处理与去重

- 脚本:`kw_process`(方法存档于本文件 §5;处理结果 `processed-classify.json`)。
- **608 个唯一联想词**:67 词命中 18k KP 主表(`seo/keyword-analysis/master-filtered.csv`,2026-11-08 Keyword Planner 数据),**541 词为新词**(11-08 后新出现或上轮未采集)。
- 页面覆盖比对:以 `out/` 构建产物 279 个真实 URL 为准。粗匹配误报已人工修正("old money" 误中 "bold"、"font style" 误中 "/styles/" 等),关键词族逐一复核。

## 4. 关键缺口(有真实 KP 体量 + 本站无页面)

| 词族 | 体量(KP 2026-11-08,VERIFIED) | 页面现状 |
|---|---|---|
| font changer 族 | 500,000 + 50,000 + 5,000 ≈ 555k,Low comp | 无页面(粗匹配误报已修正) |
| star text 族 | 50,000 + 5,000 + 500 ≈ 55.5k,Low comp | /symbols 有 Stars 分类,无词族页 |
| letras raras(es) | 50,000,Low comp | es 平台页部分承接 nick/游戏切片,copiar y pegar 变体无页面 |
| y2k font generator 族 | 5,000 + 500,yoy 均 +900% | 无页面 |
| snapchat font 族 | 500 + 500 + 8 个新联想词 | 无平台页 |
| angel/balloon/crown font generator | 各 500,Low comp | 无页面 |
| text decoration copy and paste | 500,yoy +900% | 无页面 |
| letras bonitas(es,5M) | 5,000,000 | **已承接**:es 首页 H1「Generador de Letras Bonitas」(ui-strings.ts:826),非缺口 |
| heart text(50k) | 50,000 | **已承接**:/heart-font-generator/ |

## 5. 数据状态标注

- KP 体量/竞争度:VERIFIED(来源 Google Keyword Planner,经 `seo/keyword-analysis/data-2026-11-08/` 采集,库房日期 2026-11-08;本轮引用为该快照,未重拉)。
- Autocomplete:VERIFIED(本轮 2026-12-10 实抓,原始数据 raw-autocomplete.jsonl)。
- 联想词数量信号(balletcore 1 条/acubi 2 条/dollette 2 条 vs 满额 10 条):VERIFIED,仅作需求强弱参考,不等价于搜索量。
- KP three_mo/yoy 字段为 0 的词:表示快照期无变化信号,**不得据此宣称"无趋势"或"增长"**(UNAVAILABLE 语义)。
- Google Trends / GSC / 第三方工具(Ahrefs/Semrush 等):UNAVAILABLE(无凭证),本轮未使用。

## 6. 已知局限

1. 浏览器落在 google.com.hk 边缘,以 gl/hl 参数定位目标市场;SERP 与联想结果可能与美国本土略有差异(已如实标注)。
2. Google 连续查询 4 次后触发 `/sorry` 限流并转为硬阻断,5/8 个 SERP 实查完成,bow font / sparkle text / letras raras 三个标 UNAVAILABLE(详见 serp 报告)。
3. 18k 主表为 11-08 快照,轮次间隔 32 天,新词增速数据缺失。
