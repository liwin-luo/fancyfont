# URL CANONICAL AUDIT — URL、重定向及 Canonical 审计

**审计日:** 2026-12-11 | **方法:** sitemap 278 URL 全站爬取 + out/ 静态产物 diff + vercel.json 352 条规则核对 + 关键路径 curl 实测

---

## 1. URL 清单与规范形态(A 类)

- 全站 URL 宇宙 = sitemap 278 条(与代码路由 [slug] 注册表 + out/ 产物一致)+ 重定向源 + 刻意排除页(5 hub + 404)
- **278/278:** HTTPS、全小写、无查询参数、尾斜杠统一(trailingSlash: true,`/star-symbols` → 308 → `/star-symbols/` 实测)
- www → apex 308 实测正常(`www.fancyfont.tools/star-symbols/` → apex)
- URL 唯一性:零重复(sitemap 内 grep 验证)

## 2. Canonical 审计(A 类,278 页全量)

| 检查项 | 结果 |
|---|---|
| rel=canonical 存在 | ✅ 278/278 |
| 自引用 | ✅ 278/278(零指首页、零跨页指错、零跨语言指错) |
| Canonical 指向 301/404/noindex | ✅ 零(canonical 目标=自身=200 可索引页) |
| HTTP Canonical Header | 不存在(Vercel 未配置;Google 以 HTML 为准,无影响) |
| 与 sitemap 一致 | ✅ 278/278 |
| 与 og:url 一致 | ✅ 抽样一致(同源 metadataBase) |
| 与 hreflang 集群一致 | ✅ 互指目标即各语言 canonical URL |

实现路径:src/lib/metadata.ts pageMetadata() → alternates.canonical = getSiteUrl()+locale 前缀+路径。**单点风险(P3 级提示):** canonical/OG/sitemap 全部依赖 `NEXT_PUBLIC_SITE_URL` env,fallback 硬编码 https://fancyfont.tools;env 配错即全站性错误——当前线上实测正确,仅记录风险。

## 3. 重定向审计(A 类)

vercel.json 352 条(生成器 scripts/gen-vercel-redirects.ts 为唯一事实来源,全部永久重定向,每条含双斜杠变体):

| 重定向族 | 规模 | 目标 | 实测 |
|---|---|---|---|
| zh-cn → zh | ~23+ | /zh/* 对应页 | ✅ 308 单跳 |
| id → en | ~25+ | / 对应英文页 | ✅ 308 单跳 |
| Gen-0 slug 合并(*-text-generator→*-fonts 等) | ~40+ | 对应新页 | ✅ 11-19 抽测 5 条全单跳 200 |
| 语言本地化路径(zhinan/guia/anleitung 旧路径) | 少量 | 各语言指南目录 | ✅ |
| /fancy-text-generator/ → / | 2 条 | 首页 | ⚠️ 见下 |
| /mcp/ → / | 6 条 | 各语言首页 | 正常(下线页) |
| 尾斜杠/www 变体 | 含于各条 | 规范形态 | ✅ |

**重点判读:`/fancy-text-generator/` 308 → `/`**

- 现状:站点历史头号产品词 URL 指向首页(首页 H1/title 即「Fancy Font Generator」族关键词,承接意图成立);该 URL **不在 sitemap、无内链引用**(爬取实测 0 条)→ Google 只会偶发重爬,不会浪费抓取预算;
- 11-19 GSC 数据中它属于 84 条重定向记账之一,非索引问题;
- **是否需要恢复独立落地页是商业决策而非技术缺陷**(12-10 已新增 /font-changer/ 承接相近意图)。建议:维持现状,观察 GSC 中该 URL 是否持续产生「Page is redirect」记账(正常);若未来 fancy text generator 词族竞争加剧,再评估新建独立页。

**重定向链/循环:** 抽测 + verify-redirects.ts 机制保证单跳;无链式、无循环(A 类)。

## 4. 旧 URL 处理完整性(git 考古,A 类)

- 改版前(11-17)sitemap 234 URL → 当前 278 URL,**零消失**:234 条全部在当前 sitemap,无一条依赖重定向续命;
- Gen-0 旧站 URL(约 68 个逻辑源 × 语言展开 ≈ 219 条)由 11-08 起 219 条重定向保护,11-19 实测抽样通过;
- 未覆盖缺口:**零**(重定向表中未发现源 URL 指向 404 的情况)。

## 5. 结论

URL/Canonical/重定向三层全部健康;任务书怀疑的「多语言 canonical 错指」「canonical 指向 301/404」「重定向链」均为零命中。唯一值得记录的开放项是 /fancy-text-generator/ 的商业决策(非缺陷)。
