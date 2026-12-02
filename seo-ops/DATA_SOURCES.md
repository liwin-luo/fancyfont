# DATA_SOURCES — 数据源可用性台账

> 建档：2026-12-02。原则：不可用/配额耗尽 → 标待验证，**绝不把缺失当 0**。

## 可用性矩阵（2026-12-02 实测）

| 数据源 | 状态 | 通道与说明 |
|---|---|---|
| GSC | ⚠️ 仅人工导出 | **无 API 凭证**。现有导出：`seo/gsc-2026-11-04/`（窗口 10-26→11-03）+ 历轮审计引数据。槽位 A 运行时可请用户导出最新 Performance 数据放入 `seo-ops/GSC_HISTORY/YYYY-MM-DD/`；无新导出则复用旧快照并标注日期 |
| GA4 | ❌ 未接入 | 站点源码无 gtag/GA4；无行为数据。埋点方案待用户拍板（FEATURE_BACKLOG） |
| Bing Webmaster | ❌ 待验证 | 站点无 msvalidate.01 标记，无数据通道 |
| PageSpeed Insights | ⚠️ 匿名配额 429 | API 无 key 时配额受限；用户侧 pagespeed.web.dev 手测备用 |
| 线上 curl | ✅ 可用 | 首页/robots/sitemap/canonical/hreflang/JSON-LD 每轮必查 |
| Google Autocomplete | ✅ 可用（zh-CN 除外） | suggestqueries.google.com；EN/es/pt-BR/de 正常返回；**zh-CN 该网络通道返回空**（C 类：通道限制，非无联想词） |
| 竞品 sitemap | ⚠️ 部分可用 | lingojam.com 可抓（35 URL）；copypastefont.net 被 JS 挑战拦截（「One moment, please…」），robots 无 sitemap 行 → 改用浏览器/历史采集（seo/keyword-analysis/competitor-info-gain-2026-11.md 有 67 站画像存量） |
| 历史 SEO 档案 | ✅ | seo/audit-2026-11-18/19/24、seo/keyword-analysis/（18k 词聚类+5808 autocomplete 词+24 SERP）、seo/gsc-2026-11-04、seo/rank-watch/ |

## 每轮降级采集流程（槽位 A/B 通用）

1. 线上 curl 基础健康（首页/robots/sitemap/核心页 canonical+hreflang+JSON-LD）→ A 类。
2. Autocomplete 采集（EN/es/pt-BR/de + zh 用其他网络重试或标 C）→ A 类。
3. 竞品 sitemap：lingojam 直抓；copypastefont 用存量画像 + 日期标注。
4. GSC：无新导出 → 沿用旧快照并在报告中标注「数据截至 YYYY-MM-DD，非最新」。
5. 所有缺失项在周报第 8 节列明，不编造。
