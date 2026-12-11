# TECHNICAL SEO AUDIT — 抓取、渲染、性能与技术细节

**审计日:** 2026-12-11 | **部署形态:** Next.js 15 `output: "export"` 纯静态导出 → Vercel(仓库根 CLI 部署)

---

## 1. 抓取层(A 类,实测)

| 项 | 结果 |
|---|---|
| robots.txt | ✅ `User-Agent: * Allow: /`,无任何 Disallow;另显式允许 16 个 AI 爬虫;6 个 Sitemap 行齐全 |
| meta robots | ✅ 278/278 `index, follow`;零 noindex(/404/ 由 Next 自动 noindex 兜底) |
| X-Robots-Tag | 不存在(vercel.json 无 headers 键)——当前无屏蔽影响;仅意味着平台层无按路径索引控制能力(P3 记录) |
| HTTP 状态码 | ✅ 278/278 = 200;重定向源 URL 单跳 308/301 到 200 |
| HTTPS/HSTS | ✅ 全站 HTTPS + `strict-transport-security: max-age=63072000` |
| 双 UA 一致性 | ✅ Googlebot 与浏览器 UA 的响应头/ETag 完全一致 |
| Vercel 缓存 | ✅ `x-vercel-cache: HIT` + `must-revalidate`,部署后即时失效机制正常(age 数值大但 etag 稳定) |

## 2. 渲染层(A 类)

- **正文全在初始 HTML**(静态导出):13 个核心页实测,服务端 HTML 74KB-296KB,含完整 h1/正文/FAQ;无 CSR 依赖;
- 真实浏览器渲染验证(star-symbols):title/h1/8 个 H2/110 个复制按钮/符号内容全部呈现,无空白渲染;
- Googlebot smartphone 等效性:静态 HTML 对任何 UA 相同,无 UA 差异化服务;
- 无基于 IP/浏览器语言的重定向(代码 grep 零命中)。

## 3. 性能与 Core Web Vitals(⚠️ 数据受限)

- **PSI API 匿名配额 2026-12-11 当日已耗尽(429)** → 实验室数据与 CrUX 真实用户数据**本次均未获取**,列入待授权/待人工(pagespeed.web.dev 手测);
- 间接证据:页面为静态导出、总资源小(样式页大图已两批压缩,W-1 三张 -407KB、O-3 第二梯队 chicano/cursive/elegant ~250KB 待做,见 12-07 周报);
- **明确区分:** 以上为配置层观察,不构成 CWV 达标证明;不得混用实验室与 CrUX 数据。

## 4. 结构化数据(A 类,代码 + 爬取抽样)

- @type 清单:Organization(@id 全站唯一 + author/publisher 引用)、WebApplication、HowTo、FAQPage、BreadcrumbList、Article(hub.hasPart ↔ isPartOf 双向闭环)、CollectionPage;
- 时间戳:JSON-LD 用 workMeta(contentPublished=2026-11-07/contentUpdated=2026-11-18 全局常量),指南页逐篇覆盖;
- ⚠️ 轻微不一致:指南页 Article dateModified(逐篇)与 sitemap lastmod(全局)不同源——与 SITEMAP-AUDIT P2-2 同源,一并修可选。

## 5. 移动端可用性

- 响应式布局(sm:/md: 断点),viewport meta 全站;工具交互为点击复制(button 110 个实测可用),无 hover 依赖的核心功能。未做真机测试,标注:**待人工移动端抽查**。

## 6. 资源与其他

- 服务器:Vercel 全球边缘;`access-control-allow-origin: *`(静态资源,无碍);`x-powered-by` 已关;
- GSC 验证文件 rewrite 正常部署(google824e0769c16d7fbd);
- llms.txt / llms-full.txt 面向 AI 引擎输出(力工程,与 Google 索引无冲突);
- 姊妹站 randomobject.app 互链(12-09 起,站群方向,非本轮范围)。

## 7. 技术层总结

**未发现任何阻碍 Google 发现/抓取/渲染的技术缺陷。** 唯一数据缺口是 CWV 实测(待授权)与移动端真机抽查(待人工)。技术层结论与 EXECUTIVE-SUMMARY 一致:收录问题不在技术层。
