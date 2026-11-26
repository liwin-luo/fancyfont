# 02 技术 SEO 复测(增量)

审计日期:2026-11-19 ｜ 结论:**技术层无新问题**,沿用昨日审计(../audit-2026-11-18/)结论,本轮针对"未收录原因"重新实测了可能拦截项。

| 检查项 | 方法 | 结果 |
|---|---|---|
| robots.txt | curl | ✅ Allow:/,AI bot 白名单,Sitemap 声明正确 |
| sitemap.xml | curl | ✅ 234 条(注册表推算 238,差额口径见昨日 07 号报告) |
| HTTP 状态 | curl 批量 | ✅ 现行页 200;84 个旧 URL 单跳 308;无 404/5xx 抽样异常 |
| canonical | 抽样 /、/es/、/zh/、/bold-fonts/、/es/bold-fonts/、/zh/cursive-fonts/、/symbols/、learn ×2 | ✅ 全部自引用,无跨语言 canonical |
| hreflang | 抽样 9 页 | ✅ 按实际可用语言输出、互指完整、x-default→en;en 独有页仅 en+x-default(targets 全 200) |
| meta robots | 同上 | ✅ index,follow |
| 渲染 | curl 直出 HTML | ✅ SSR,内容在首屏 HTML,非 CSR |
| 多语言映射 | zh-cn→zh、id→en | ✅ 308 单跳,与 canonical/hreflang 一致 |
| hreflang 大小写陷阱 | — | ℹ️ React 输出 `hrefLang`(驼峰);HTML 属性不区分大小写,有效。审计工具若用大小写敏感正则会误报缺失(本轮已踩过并修正) |
| 软 404 | 抽样 | 未发现 |
| Schema | 昨日已验证 | 沿用 |

**技术性拦截全部排除 → 未收录原因指向域名级信号与内容层重叠(见 04/05 号报告)。**
