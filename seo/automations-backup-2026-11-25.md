# fancyfont.tools 定时任务备份 — 重建前备份 2026-11-25

> 注明：本文件为「重建前备份 2026-11-25」。实际操作为 CronUpdate 原地修改（非删除重建），此份用于回滚与审计。
> 来源：CronList 全量 JSON 原文（fancyfont 工作区，2026-11-25 采集）。CronList 只作用当前工作区，本工作区共 1 个自动化。

## 原始状态速览

| 字段 | 值 |
|---|---|
| automationId | automation-0fb3337f-3330-4bea-af50-0ea08c8b1320 |
| title | fancyfont每周二 SEO 文章：研究→写作→发布 |
| cronExpr | `0 10 * * 2,5`（周二+周五 10:00，双跑） |
| nextRunAt | 1795744800000 = 2026-11-27 10:00 本地（周五档） |
| lastRunAt | 1795485622437 = 2026-11-24 10:00:22 本地（周二档） |
| runCount / recurring / enabled | 3 / true / true |

**与任务书前提的差异**：任务书假设原 cron 为 `0 9 * * 2`，实测为 `0 10 * * 2,5`（周二+周五双跑）。已按 AUT §4/§3 目标值 `0 10 * * 3`（周三 10:00 单跑）执行——既入窗错峰，也把超产的双跑纠正回 D2=1 篇/周档位。

## CronList 全量 JSON 原文

```json
{"automations":[{"automationId":"automation-0fb3337f-3330-4bea-af50-0ea08c8b1320","title":"fancyfont每周二 SEO 文章：研究→写作→发布","cronExpr":"0 10 * * 2,5","prompt":"按 seo-eat-workflow skill 的完整流程为 fancyfont.tools 制作并发布一篇 SEO 文章（每周二一篇）。步骤：1) 选题研究：分析 Google 下拉提示（autocomplete）、People Also Ask、目标词 SERP 前 20，结合 seo/keyword-analysis/ 下的关键词聚类数据与竞品信息增益报告，寻找信息增益点（竞品没有而我们能补充的内容），优先选择有搜索潜力且与我们工具页相关的主题（如 fancy fonts、twitter fonts、symbols、es: letras bonitas 等已验证的缺口词族）。2) 写作：图文并茂、符合 Google E-E-A-T 规范，包含真实截图/生成的插图与示例字体效果图；文章内按主题聚类内链到具体工具页面（如 /fancy-fonts、/twitter-fonts 等对应站内工具页），实现内链信号传递。3) 按站点流程发布（sites/fontdrafts，部署走本地 CLI：cd sites/fontdrafts && vercel --prod --yes），并记录到选题台账。完成后向用户汇报选题、增益点、URL 与发布状态。","enabled":true,"lifecycleStatus":"active","nextRunAt":1795744800000,"lastRunAt":1795485622437,"runCount":3,"recurring":true}]}
```

## 本次变更（2026-11-25，CronUpdate 原地修改）

- cron：`0 10 * * 2,5` → `0 10 * * 3`
- title：「fancyfont每周二 SEO 文章：研究→写作→发布」→「每周三10:00 SEO文章（fancyfont.tools，E-E-A-T流程）」
- prompt：原文逐条保留 + 末尾追加 AUT 全局治理六条；另做 3 处与事实同步的勘误（均有 memory 记录佐证）：
  1. 「每周二一篇」→「每周三一篇」（与新 cron 同步）；
  2. 部署路径 `cd sites/fontdrafts && vercel --prod --yes` → 仓库根 `npx vercel --prod --yes`（sites/fontdrafts 已无源码，见 weekly-seo-article-automation 记忆 2026-11-17 条）；
  3. 补入 npm test TDK 门禁（tdk-budget.test.ts）与 guides-en.ts slug 防撞车（原 prompt 缺失，属任务书认定应保留的原约束）。

---

## 第二段 · v2.0 统一重设前备份 2026-11-25

> 注明：**v2.0 统一重设前备份 2026-11-25**。本段是 AUT v2.0 七段模板改写**之前**的 CronList 全量 JSON 原文（prompt 一字不落）。
> 采集时间：2026-11-26 凌晨 CST（00:09 之后、CronUpdate 改写之前；派工跨零点执行，注明按派工单写 11-25）。
> 上方第一段（重建前备份）是更早一版原文：本段追加时未覆盖、未改动其一字（追加前 3306 字节，sha256 `d49aed3e1728e6ad602fb02694186b51896d2a325c537e60ae8f616ee4fb8be6`）。
> 来源：CronList（fancyfont 工作区），本工作区共 1 个自动化。

### 改写前状态速览

| 字段 | 值 |
|---|---|
| automationId | automation-0fb3337f-3330-4bea-af50-0ea08c8b1320 |
| title | 每周三10:00 SEO文章（fancyfont.tools，E-E-A-T流程） |
| cronExpr | `0 10 * * 3`（周三 10:00；已在第一段所述 16:54 的改版中落位，v2.0 重设时保持不变） |
| nextRunAt | 1796176800000 = 2026-12-02 10:00 本地（周三档） |
| lastRunAt | 1795485622437 = 2026-11-24 10:00:22 本地 |
| runCount / recurring / enabled | 3 / true / true |

### CronList 全量 JSON 原文

```json
{"automations":[{"automationId":"automation-0fb3337f-3330-4bea-af50-0ea08c8b1320","title":"每周三10:00 SEO文章（fancyfont.tools，E-E-A-T流程）","cronExpr":"0 10 * * 3","prompt":"按 seo-eat-workflow skill 的完整流程为 fancyfont.tools 制作并发布一篇 SEO 文章（每周三一篇）。步骤：1) 选题研究：分析 Google 下拉提示（autocomplete）、People Also Ask、目标词 SERP 前 20，结合 seo/keyword-analysis/ 下的关键词聚类数据与竞品信息增益报告，寻找信息增益点（竞品没有而我们能补充的内容），优先选择有搜索潜力且与我们工具页相关的主题（如 fancy fonts、twitter fonts、symbols、es: letras bonitas 等已验证的缺口词族）。2) 写作：图文并茂、符合 Google E-E-A-T 规范，包含真实截图/生成的插图与示例字体效果图；文章内按主题聚类内链到具体工具页面（如 /fancy-fonts、/twitter-fonts 等对应站内工具页），实现内链信号传递。3) 按站点流程发布（仓库根即应用，部署走本地 CLI：在仓库根目录执行 npx vercel --prod --yes），发布前跑 npm test 通过 TDK 门禁（title ≤60 / description ≤160），写前先查 src/lib/content/guides-en.ts 现有 slug 防撞车，并记录到选题台账。完成后向用户汇报选题、增益点、URL 与发布状态。【全局治理（2026-11-25 起）】执行遵循 /Users/luogangming/projects-b/1-tool-site-growth-os/00-ENGINE/04-automations.md（doc_id AUT）：①文章任务只在工作日 10:00–20:00 产出；②配额礼貌：Google autocomplete（suggestqueries.google.com/complete/search?client=firefox）优先，WebSearch ≤20 次/次，被墙降级 WebFetch Bing/DDG 并如实标注；③幂等：写前先查 guides-en.ts 现有 slug 与选题台账，已完成跳过；④本站档位 D2=1 篇/周，不擅自加量；⑤运行结束回写项目记忆；⑥部署授权边界不变（原 prompt 红线优先）。","enabled":true,"lifecycleStatus":"active","nextRunAt":1796176800000,"lastRunAt":1795485622437,"runCount":3,"recurring":true}]}
```

### 本次变更（v2.0 统一重设，2026-11-26 凌晨 CST，CronUpdate 原地修改，id 未变）

- title：「每周三10:00 SEO文章（fancyfont.tools，E-E-A-T流程）」→「fancyfont·文章·周三10:00·1篇/周」（AUT §7 命名法）
- cron：`0 10 * * 3` → 不变（§4 确认值已于 11-25 16:54 落位，本次未传 cron）
- prompt：整篇改写为 AUT §7 七段模板；全局规则（时间窗/配额/档位/回写/部署边界）不再内嵌，由【规则】统一指向 AUT。enabled 与运行历史未动（enabled=true，runCount=3，lastRunAt=1795485622437，nextRunAt=1796176800000）。

**原操作性约束 → 新 prompt 位置**（20 条，一条未丢）：

| # | 改写前 prompt 的约束 | 改写后位置 |
|---|---|---|
| 1 | 按 seo-eat-workflow skill 的完整流程 | 【执行】首句（需求验证 → Brief → 撰稿 → 内链 → 技术验收，含独立评审门） |
| 2 | 为 fancyfont.tools 制作并发布一篇（每周三一篇） | 【任务】每周 1 篇 + 【执行】每次运行 1 篇 |
| 3 | 选题研究：Google 下拉（autocomplete）、People Also Ask、目标词 SERP 前 20 | 【执行】① |
| 4 | 结合 seo/keyword-analysis/ 关键词聚类数据与竞品信息增益报告 | 【执行】① |
| 5 | 找信息增益点（竞品没有而我们能补充的） | 【执行】① |
| 6 | 优先有搜索潜力且与工具页相关的主题；已验证缺口词族（fancy fonts、twitter fonts、symbols、es: letras bonitas） | 【执行】① |
| 7 | 图文并茂、符合 Google E-E-A-T；含真实截图/生成的插图与示例字体效果图 | 【执行】③ |
| 8 | 按主题聚类内链到具体工具页，传递内链信号 | 【执行】③ |
| 9 | 按站点流程发布：仓库根即应用，仓库根目录执行 npx vercel --prod --yes | 【执行】④ + 【边界】 |
| 10 | 发布前跑 npm test 通过 TDK 门禁（title ≤60 / description ≤160） | 【执行】④ |
| 11 | 写前先查 src/lib/content/guides-en.ts 现有 slug 防撞车 | 【幂等】+ 【执行】② |
| 12 | 记录到选题台账 | 【执行】⑤ + 【产出】+ 【收尾】 |
| 13 | 完成后向用户汇报选题、增益点、URL 与发布状态 | 【收尾】 |
| 14 | 执行遵循 04-automations.md（doc_id AUT） | 【规则】 |
| 15 | 文章任务只在工作日 10:00–20:00 产出 | 【规则】→ AUT §2.2（cron 已在窗内；错过档不补跑见【幂等】） |
| 16 | autocomplete（suggestqueries…client=firefox）优先、WebSearch ≤20 次/次、被墙降级 WebFetch Bing/DDG 并如实标注 | 【边界】+ 【执行】①（端点） |
| 17 | 幂等：写前查 slug 与选题台账，已完成跳过 | 【幂等】 |
| 18 | 档位 D2=1 篇/周，不擅自加量 | 【任务】+ 【执行】 |
| 19 | 运行结束回写项目记忆 | 【收尾】 |
| 20 | 部署授权边界不变（原 prompt 红线优先） | 【边界】vercel --prod 已入 prompt |

**勘误 1 处（有据）**：原内链示例 `/fancy-fonts` 在仓库无页面、无重定向，线上 404（2026-11-26 curl 实测；`/twitter-fonts/` 为 200）→ 示例只留 `/twitter-fonts/`，并写明"只链站内真实存在的工具页"。约束本身（按主题聚类内链到具体工具页）未变。

**新增的运行时指针（非原文，均已核实存在）**：选题台账落点 `article-brief-*.md` + `blog-topics.md`；配图管线 `scripts/img/`（base.css）→ Chrome headless 1200×675 → `public/guides/`（来自 memory 2026-11-17 首跑记录）；`relatedTools` / `appearOn` 两个字段名；【产出】三条路径与命名；技能文件路径；两处显式化——"门禁不过不部署""发布已授权，无需停下另行索取"（AUT §5.5 本站授权的原义）。
