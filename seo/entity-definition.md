# FancyFont 统一 Entity Definition（v1.0，2026-11-20）

> 依据 SEO-GEO 知识库 §5-C1。全站站内文案、schema、站外档案统一按本表执行。
> 变体措辞允许（Entity Consistency：身份稳定、自然语言可变），但**主名与类别修饰语必须每次出现**。

## 四件套

| 字段 | 统一值 | 说明 |
|---|---|---|
| **Official Name（唯一主名）** | `FancyFont` | schema.name、About、页脚、站外档案一律用此写法（无空格）|
| alternateName（变体降级） | `Fancy Font Generator` | 仅作为页面 title/H1 的功能描述短语与 schema alternateName，**不再作为品牌名独立出现** |
| **Primary Category** | `browser-based fancy text generator`（浏览器端花式文字生成器）| 每个来源（站内+站外）都出现一次，句式可变 |
| **Core Topics** | Unicode 字体样式生成 · 昵称装饰框 · 文本符号 · 平台适配（IG/TikTok/Discord 等）| 3–5 个，与类别强相关 |
| **Target Audience** | 给社交平台昵称/简介/内容加花式文字的个人用户 | — |

## 关键区分修饰语（每次描述自己必带其一）

- `browser-based`（浏览器直接用）
- `no install / no upload`（无需安装、本地处理）

## 禁止用语表（会把品牌推向"桌面软件"语义空间的词）

`desktop app`、`download`、`install`、`Windows/Mac app`、`software download` —— 一律不用于描述自己。

## schema 关联规则（本次改造后已生效）

- Organization `@id` = `https://fancyfont.tools/#organization`，定义在 About 页。
- 全站 `workMeta()` 的 `author` / `publisher` 均以该 `@id` 引用 → Article / WebApplication 挂到同一实体图。
- `sameAs` 暂留空：无已核实的自有官方权威档案，留空优于乱填（护栏 H9）。

## 站外话术模板（Brand+Context+Relationship，禁止精确匹配堆叠）

- 英文：`FancyFont is a browser-based fancy text generator with 182 Unicode styles — no install, no upload.`
- 西语：`FancyFont es un generador de letras bonitas que funciona en el navegador, sin instalar nada.`
- 葡语：`FancyFont é um gerador de fontes criativas que roda no navegador, sem instalar nada.`

## 一致性自检表（每次发外链/建档案后过一遍）

1. 主名写的是 `FancyFont`（无空格）？
2. 类别修饰语（browser-based 花式文字生成器）出现了一次？
3. 没有使用禁止用语表中的词？
4. 链接指向 `https://fancyfont.tools/`（根域，非深链）？
5. 与其他来源的描述同属一个 Semantic Cluster（类别不互斥）？
