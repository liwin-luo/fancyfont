# Opportunity — /styles/zalgo-text/ 补 cursed/scary 同义词覆盖（UPDATE_EXISTING）

- 日期：2026-11-22
- 类型：**UPDATE_EXISTING**
- 状态：待人工审核
- 优先级：**P0（纯内容编辑，零开发风险，词量最大）**

## 证据（全部 REAL_DATA，KP 导出 2026-11-08 + 代码实查 2026-11-22）

| Keyword | Volume | 现状 |
|---|---|---|
| cursed text generator | 50000 | 映射到 zalgo 页，但 title/H1/H2 均无 "cursed" |
| scary text generator | 50000 | 同上 |
| cursed font generator / scary font generator | 各 5000 | 同上 |
| cursed text copy paste | 5000，YoY +900% | 同上 |
| scary font generator copy and paste 等 | 各 500 | 同上 |

代码实查（`src/lib/content/style-pages-en.ts` zalgo-text 条目）：
- title: "Zalgo Text Generator — 3 Glitch Levels & Cleaner"（只含 glitch）
- H1: "Zalgo Text Generator"
- 正文已有 blurred/glitched extraSection（tdk-adjustments 建议五同义词中唯一已落地的）
- `cursed` 仅在 intro/description 里出现一次；**无 cursed/scary/creepy 专属 H2 段**
- placeholder 已是 "Cursed"（产品侧已认可 cursed 同义）

`tdk-adjustments.md`（11-08）早已建议"H2 小节覆盖 glitch/creepy/cursed/weird/blurred 同义词"，目前只落地了 blurred。

## 建议改动（交 Cursor 的规格）

1. **title**：`Cursed Text Generator (Zalgo) — 3 Glitch Levels & Cleaner`
   - 理由：cursed(50k) 词族大于 zalgo 本词；cursed+括号保留 zalgo 品牌词。H1 同步改 `Cursed Text Generator (Zalgo)`。
   - **风险提示**：该页已有排名资产（zalgo 词），改 H1 有波动风险——折中方案见下。
   - **保守替代**：H1 不动，仅 title 前缀加 "Cursed Text Generator"（title≠H1 在本站有 bold 页先例：title/H1 分工）。
2. **description**：补 "cursed scary text" 词，如 "Stack cursed marks in three intensities — from lightly glitched to fully scary…"
3. **新增 extraSection**（放 blurred 段之后）：heading "Cursed and scary text — same engine, spookier name"；内容说明 cursed/scary/creepy/zalgo 都是同一字符堆叠效果的叫法、cursed 用法建议（heavy 用于短恐怖文案）、链接 crazy-font-generator（已有）。
4. FAQ 补一问："Is cursed text the same as zalgo?" — 是同义的社区叫法，解释来历（H. P. Lovecraft / creepypasta 社区），一段即可。
5. 五语同步：en 先行；zh/es/pt-br/de 的 copy 有该页的按 tdk-adjustments 同步补词。

## 评分（84/100 等效）

词量 100k+（两个 50k 头词）零新页面成本、无开发量、竞品侧 superscriptgenerator 等已有先例（smallcaps.app 的"专业区分"范式可借鉴）——唯一扣分项是 H1 改动的排名波动风险，故给保守替代方案。
