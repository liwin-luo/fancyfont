# 03 页面分类与模板分析(增量)

审计日期:2026-11-19 ｜ 模板架构与全量页面清单沿用昨日审计(../audit-2026-11-18/01 号报告 §3:77 slug / 238 URL)。本轮补充:B 组 122 个真问题 URL 的类型分布与模板归因。

## 全站模板(3 内容模板 + 结构页,由 src/app/_shared/handlers.tsx 工厂按 locale 复用)

| 模板 | 文件 | 数据来源 | 页面族 |
|---|---|---|---|
| style-page | src/components/page-templates/style-page.tsx | src/lib/style-pages.ts + content/style-pages-*.ts(11 文件) | *-fonts / *-generator |
| platform-page | platform-page.tsx | platform-pages.ts + content/platform-pages-*.ts | 平台页 + 游戏页 |
| guide | guide.tsx | content/guides-{en,zh-cn,es,pt-br,de}.ts | learn/guia/anleitung/zhinan |
| hubs | hubs.tsx | hubs.ts + ui-strings | /styles/ /platforms/ |
| prose | prose.tsx | content/legal-* | about/privacy/terms/contact |

路由为 5 个 catch-all(src/app/(en)/(es)/(de)/(ptbr)/(zh)/[slug]),SSG 注册表驱动。

## 122 个未收录 URL 的类型分布

| 类型 | 数量 | 模板归因 | 判定 |
|---|---|---|---|
| Trust/Legal | 12 | prose | 正常不索引 |
| Educational | 17 | guide | 健康,域名级滞留 |
| Style/Tool | 55 | style-page | 文案独占;styleIds 网格跨页重叠 → 降重 |
| Platform | 22 | platform-page | 健康 |
| Game | 9 | platform-page | 健康(hub+叶分层) |
| Hub | 5 | hubs | 🔴 无独有正文,结构性低价值 |
| Symbols | 1 | tools-en 注册 | 维持昨日 P0 |
| Homepage | 1 | home | 孤例 |

详细证据与逐组判定见 05 号报告;共享/独占内容矩阵见 Explore 分析结论(已并入 04 §3)。

## 搜索意图重叠(仅存的三组,其余已合并)

1. small-fonts ↔ tiny-text-generator ↔ superscript-subscript-generator(输出同构)
2. cursive-fonts ↔ italic-text-generator(网格 5 样式双向重叠)
3. styles/platforms hub ↔ 各叶子页(内容逐字复用)

处理方案见 06 号报告问题 2/3/4。
