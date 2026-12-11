# SITEMAP AUDIT — Sitemap 专项审计(最高优先级项)

**审计日:** 2026-12-11 | **结论先行:未发现任何可导致 GSC「Temporary processing error」的文件侧缺陷。**

---

## 1. Sitemap 结构图

```
https://fancyfont.tools/robots.txt          ← 声明全部 6 个 sitemap(Sitemap 行 ×6)
└── sitemap.xml  = sitemapindex(仅列 5 个子文件,最简结构)
    ├── sitemap-en.xml      87 URL(82 条 lastmod=11-18 + 5 条=12-10)
    ├── sitemap-zh.xml      60 URL(全部 lastmod=11-18)
    ├── sitemap-es.xml      45 URL(同上)
    ├── sitemap-pt-br.xml   44 URL(同上)
    └── sitemap-de.xml      42 URL(同上)
                              合计 278 URL,零重复,零跨文件重复
```

- 生成管线:`scripts/gen-locale-sitemaps.ts`(build 前执行)← 唯一事实源 `src/lib/sitemap-entries.ts`
- 符合站群钦定约定(2026-12-10):sitemapindex 只指语言子文件;urlset 最简四项 loc/lastmod/changefreq/priority;**无 xhtml:link**(hreflang 统一由页面 head 承担,本轮已实测 5 份子文件均无 xhtml:link);无 XSL

## 2. HTTP 层实测(A 类,2026-12-11)

| 文件 | 状态 | Content-Type | 大小 | 备注 |
|---|---|---|---|---|
| sitemap.xml | 200 | application/xml | 700 B | `content-disposition: inline` |
| sitemap-en.xml | 200 | application/xml | 14.9 KB | — |
| sitemap-zh.xml | 200 | application/xml | 10.4 KB | — |
| sitemap-es.xml | 200 | application/xml | 7.8 KB | — |
| sitemap-pt-br.xml | 200 | application/xml | 7.7 KB | — |
| sitemap-de.xml | 200 | application/xml | 7.3 KB | — |

- 双 UA 对照(Googlebot 2.1 vs Chrome):状态码/ETag/内容完全一致 → **Googlebot 获取无障碍**
- `x-vercel-cache: HIT` + `cache-control: public, max-age=0, must-revalidate`:Vercel 静态缓存正常,无 5xx、无重定向、无偶发异常(连续两轮抓取一致)
- robots.txt 实测:无任何 Disallow,6 个 Sitemap 行齐全

## 3. XML 层 + SEO 规范层(A 类,278 URL 全量核验)

**XML 层:** xmllint 6/6 通过;无非法字符;无未转义 `&`;index→子文件引用全部可达;`<url>` 数与 `<loc>` 数一致(87/60/45/44/42)。

**规范层(278 URL 全部核验):**

| 检查项 | 结果 |
|---|---|
| 全部 200 | ✅ 278/278(2026-12-11 全站爬取) |
| 可索引性 | ✅ 无 noindex 页;meta robots 全部 index,follow |
| 含重定向/404 URL | ✅ 零(fancy-text-generator、mcp、zh-cn 族、id 族等重定向 URL 均未入表) |
| canonical 与 sitemap 一致 | ✅ 278/278 自引用且等于 sitemap URL |
| HTTPS / 规范形态 | ✅ 全部 https、全小写、无参数、尾斜杠统一 |
| lastmod | ✅ 页面级真实日期约定已落实:12-10 批 5 新页=2026-12-10,其余=全站约定值 2026-11-18 |

**与实际路由差异(out/ 产物对照):** sitemap 278 URL 全部存在于静态产物;产物多出的 8 个路径为刻意排除项:5 个指南 hub(learn/zhinan/guia/anleitung,待补正文后入表)+ /404/ + GSC 验证文件 + 根 index 产物。**sitemap 无缺漏、无虚报。**

## 4. 「Temporary processing error」判读(回应任务书核心疑问)

截图状态(12-10,/star-symbols/):Sitemap = Temporary processing error。

**已验证事实:**
1. 6 个 sitemap 文件当日全部健康(200/XML 合法/双 UA 一致)——文件损坏假设排除;
2. **12-10 正是 sitemap 重构日**:当天完成「拆分 5 语言子文件 → 改 sitemapindex → 删 src/app/sitemap.ts → XSL 加了又撤 → 去 hreflang → lastmod 精确化」共 5+ 次提交与部署;
3. URL Inspection 的「Sitemap」栏反映的是 GSC 侧该 URL 与 sitemap 的关联处理状态,GSC 处理新的 index→子文件结构需要时间,重构窗口内报临时错误属预期行为;
4. 拆分后是否在 GSC 重新提交 5 份子文件**无记录可查**(12-07 周报已列「GSC sitemap 重提」为待人工项)。

**判读(标注为可能原因,非已验证):** Temporary processing error = 12-10 重构窗口 + 拆分后 GSC 侧处理/重提未完成的临时状态。**不属于文件损坏,无需重写 sitemap**(任务书「先确认 Google 是否真的无法读取」的答案:能读,实测全绿)。

**收口动作:** GSC Sitemaps 页人工确认 5 份子文件状态并重提(见 FIX-IMPLEMENTATION-PLAN P1);若重提后仍持续报错 >2 周,再升级排查(GSC 侧日志不可得时无更多可做)。

## 5. 异常清单与修复建议

| # | 级别 | 发现 | 建议 |
|---|---|---|---|
| 1 | P2 | sitemapindex 中 5 个子文件的 `<lastmod>` 均为 2026-11-18,而 sitemap-en.xml 实际含 12-10 变更 | 生成脚本 index 段改取各语言条目 max(lastmod);非协议违规(Google 自行重算),仅信号自洽性 |
| 2 | P2(可选) | 51 篇指南有逐篇 `updated` 字段但 sitemap 用全局日期 | `sitemap-entries.ts` 指南段改用逐篇日期,与站群「页面级真实日期」约定对齐 |
| 3 | 观察 | changefreq/priority 为手工估值 | Google 已忽略该两字段,维持约定即可 |
| 4 | 观察 | 5 个指南 hub 不在 sitemap(但 indexable+有内链) | 刻意决策,补正文后再入表 |
| 5 | P1 | 拆分后 GSC 侧重提状态未确认 | 人工确认+重提(非 sitemap 文件问题) |

**修复建议中明确不做的事:** 不因 Temporary processing error 重写 sitemap 结构;不加回 hreflang;不加 XSL——三者均违反站群钦定约定且无证据支持。
