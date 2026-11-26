# 07 优先级路线图(待用户确认后执行)

前提:第一阶段只审计。以下为第二阶段执行队列,顺序按"证据强度 × 影响 × 风险"。

## P0 — 数据补全(✅ 已闭环 2026-11-19)

1. ~~A/B/C 组导出~~ ✅ 三组齐全,主因定案:**域名接管整站重评估**(Indexed 11-10 单日 187→74)。后续只需每周二例行导出跟踪趋势。
2. GSC 提交 sitemap 重抓;对核心 20 页(en 首页、6 平台页、symbols、styles hub、4 个高频 style 页)分批"请求编入索引",每日 ≤10 条。
3. 等待 11-23 的 GSC tiny↔sup-sub 裁决点(既有排期),把数据一并纳入问题 2 的定案。

## P1 — 内容层修复(低风险,域名信号恢复的前提是内容判定改善)

| # | 动作 | 文件 | 风险 |
|---|---|---|---|
| 1 | hub 页补独有正文(对比表+决策树,×5 语) | hubs.tsx、ui-strings.ts、hubs.ts | 低;不动 URL |
| 2 | small/tiny/sup-sub styleIds 差异化收窄 | style-pages.ts | 低;不动 URL |
| 3 | italic 页移除 script/boldScript 两行 | style-pages.ts | 低 |
| 4 | /symbols/ P0 改造(昨日方案) | tools-en.ts | 低 |

所有 P1 均不涉及 URL 变化 → 无需 301、无需改 sitemap、不影响现有内链(appearOn 机制不动)。

## P2 — 观察项(不动手)

- 55 个 style 页网格降重后的收录变化(30 天窗口)
- 12 个 Trust/Legal 页:保持现状
- 84 个 308 URL:保持现状,永不清零式"修复"

## 时间线

- D0(今天):报告交付,等确认
- D+1~3:A/C 组导入,二轮对照;GSC 手动请求批次 1
- D+3~7:P1 四项改造 + 部署(本地 vercel CLI 流程)
- D+30:GSC Coverage 趋势与 Performance 复查,写验证报告(08 号模板)
