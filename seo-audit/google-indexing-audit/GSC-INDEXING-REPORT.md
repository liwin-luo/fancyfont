# GSC INDEXING REPORT — Google 索引状态报告

**审计日:** 2026-12-11 | **数据通道状态:无 API 凭证、无浏览器登录态,本会话无法读取 GSC 实时数据**

本报告基于三类**真实存量数据** + 一张用户提供的 URL Inspection 截图;所有实时数据列入文末待授权清单。**未使用 site: 查询替代收录统计。**

---

## 1. 数据通道审计结论(本会话实测)

| 通道 | 状态 | 证据 |
|---|---|---|
| GSC API | ❌ 无凭证 | `seo-ops/DATA_SOURCES.md`:「仅人工导出,无 API 凭证」 |
| 浏览器实时访问 | ❌ 无登录态 | 2026-12-11 实测:IAB 打开 `search.google.com/search-console` 被重定向至 Google 登录页;用户 Chrome 未接入 Browser Bridge |
| 历史导出 | ⚠️ 三批,两批可引用 | 11-04 快照(已归档)、11-19 Coverage 导出判读(已归档 audit-2026-11-19/04)、12-03 CNI 导出(**未归档**,仅有会话判读记录转述) |

## 2. 已知索引状态数据(按时间线)

### 2.1 上线窗口(数据源:GSC 快照 2026-11-04,窗口 10-26→11-02)

- Total clicks **23** / impressions **2,196** / 平均位置 **28.9**;156 个 URL 有展示
- 新域观察期典型特征:排名普遍二页后,曝光浏览式增长(8 天展示 ~20 倍)
- 值得注意:当时获得点击/展示的含 `/zh-cn/cod-name-generator/`、`/zh-cn/blank-space/`、`/zh-cn/mcp/` 等 **zh-cn 幽灵路径**(现已 301→/zh/)——旧站遗产仍在流量池里

### 2.2 域名接管后(数据源:GSC Coverage 导出 2026-11-19,已归档判读)

「Crawled - currently not indexed」全量 206 条,趋势:11-06=2 → 11-07=65 → 11-10=189 → 11-14 起 206 持平、**16 天零回落**。

结构拆解(逐一核验):

| 分组 | 数量 | 定性 |
|---|---|---|
| 重定向 URL 记账(zh-cn 23 / id 25 / slug 合并 ~10 / mcp 3 / fancy-text-generator 等) | **84(41%)** | ✅ 正常记账,非问题,勿修 |
| 真问题(在 sitemap 且 200 的滞留页) | **122** | 分语言见下表 |

**分语言未收录率(122 条 / 各语言 sitemap 页数)——关键反直觉证据:**

| 语言 | sitemap 页数 | 滞留 | 未收录率 |
|---|---|---|---|
| **en** | 68 | 50 | **74%** |
| es | 45 | 25 | 56% |
| pt-br | 44 | 20 | 45% |
| de | 42 | 16 | 38% |
| zh | 35 | 11 | 31% |

→ **英文页滞留率最高**,推翻「翻译页被歧视」直觉;与「11-08 同域换内容 → 整站重评估」时间线精确对齐(根因详见 EXECUTIVE-SUMMARY 第一节)。

页面类型构成(122 条):法务 12(Google 常态不索引,无需处理)、指南 17、hub 5(结构性低价值)、样式页 55、平台页 22、游戏页 9、首页孤例 1、symbols 1(当日 P0,已于 11-24 修复上线)。

### 2.3 12-03 CNI 验证轮(数据源:会话判读记录;**原始导出未归档,标注为转述**)

- 221 URL 验证:P184 / F37
- 仅 7 条为 11-26 部署后重爬,全部仍失败;zh-cn 2 条为幽灵
- 幽灵条目合计:**zh-cn 32 + id 24 = 56 条**(Gen-0/已下线语言残留,301/308 已覆盖,自然衰减中)
- 依据该判读产出 16 页信息增益(a019431/601471d,已部署上线)

### 2.4 用户提供的 URL Inspection 截图(/star-symbols/,2026-12-10)

| 字段 | 截图值 | 判读 |
|---|---|---|
| Last crawl | Dec 10, 2026 | ✅ Google 已发现并抓取(与 IndexNow 12-10 推送一致) |
| Page fetch | Successful | ✅ 抓取无障碍 |
| Crawl allowed / Indexing allowed | Yes / Yes | ✅ 无屏蔽 |
| User-declared canonical | /star-symbols/ | ✅ 与页面实际声明一致(本轮实测) |
| Google-selected canonical | Inspected URL | ✅ **Google 接受了声明的 canonical**,无 canonical 冲突 |
| Referring page | None detected | ⚠️ 与本轮实测一致:该页**零内链**(P1 问题) |
| Sitemap | **Temporary processing error** | ⚠️ 见 SITEMAP-AUDIT 第 4 节:无文件侧缺陷可复现;12-10 当天 sitemap 正在重构(5 次提交+部署),且拆分后 GSC 侧重提未确认——临时状态概率最大 |

**重要:** 该截图只证明「抓取成功+canonical 被接受」,不证明已收录;也不证明 sitemap 损坏。截图中唯一真实的行动项是 Referring page(补内链)。

## 3. 分页面类型收录状况(基于 11-19 数据 + 本轮复核)

| 类型 | 状态 |
|---|---|
| 核心工具页 | 首页×5、生成器主力页在 11-10 前后被批量爬取后滞留;无技术障碍,待重评估释放 |
| 内容文章(指南) | 17 篇滞留(11-19),文案独占非重复,属域名级停滞 |
| 新页面 vs 旧页面 | 12-10 批次 5 页:仅 star-symbols 有截图证据(已抓取);font-changer/new-year/y2k/snapchat 无 GSC 记录可查(待授权) |
| 法务页 | 常态不索引,不处理 |

## 4. 需要账号授权才能完成的事项(待授权清单)

1. **Page Indexing 报告全量导出**:Indexed / Not Indexed 总数与全部原因分布 → 验证重评估是否解除(唯一能关闭根因 1 悬案的数据)
2. **Crawled-not-indexed 与 Discovered-not-indexed 两组 URL 清单** → 确认三批新页(11-26 的 29 页 / 12-03 roblox / 12-10 的 5 页)转正率
3. **Sitemaps 报告截图/导出**:5 份子 sitemap 提交状态、发现数、处理错误 → 直接关闭「Temporary processing error」悬案
4. **批量 URL Inspection**(≥20 条样本,覆盖各语言×各类型×三批新页)
5. **Performance 数据**(近 28 天)→ 11-26/12-03 批次曝光是否已起量
6. CrUX 真实用户 CWV(PSI API 匿名配额 2026-12-11 当日已耗尽;可人工跑 pagespeed.web.dev)

> 获取方式任选:人工导出归档至 `seo-ops/GSC_HISTORY/2026-12-11/`(推荐,零门槛)/ GSC 只读 OAuth 凭证 / 用户 Chrome 接入 Browser Bridge。
