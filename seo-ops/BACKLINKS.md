# BACKLINKS 台账 — fancyfont.tools（创意生成簇）

> 注：站长 2026-12-09 指令——即日起停止手动部署（vercel/wrangler/netlify CLI 一律不跑），后续改动随下次例行发布窗口自动上线。本表 12-09 条目在指令送达前已完成直传，按事实记录为「已上线」，后续条目将记「待例行自动上线（随下次例行发布窗口）」。

## 出站互链

| 日期 | 来源页面 | 目标 | 锚文本 | 位置 | 部署凭证 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-09 | `/`（EN 首页 "Start here" 小节末卡） | https://randomobject.app/ | Random Object Generator — random objects, words & names | 首页主要内容之后、footer 之前 | 已上线（指令前直传）：vercel dpl_FyQZ4AP8H4vgF3CGDYD3QMwNR5ZN / fontdrafts-7zvjm2nq8-liwins-projects.vercel.app |
| 2026-12-09 | `/zh/`（中文首页同小节） | https://randomobject.app/ | 随机物品生成器 — 物品、单词与名字 | 同上 | 同一部署 |
| 2026-12-09 | `/es/`（西语首页同小节） | https://randomobject.app/ | Generador de objetos aleatorios — objetos, palabras y nombres | 同上 | 同一部署 |
| 2026-12-09 | `/pt-br/`（葡语首页同小节） | https://randomobject.app/ | Gerador de objetos aleatórios — objetos, palavras e nomes | 同上 | 同一部署 |
| 2026-12-09 | `/de/`（德语首页同小节） | https://randomobject.app/ | Zufallsobjekt-Generator — Objekte, Wörter & Namen | 同上 | 同一部署 |

实现细节：首页已有 "Related tools" 形态小节（`RelatedTools` 组件，标题 "Start here"），按纪律就地扩写——向 `ui.home.startLinks`（5 个 locale：en/zh-cn/es/pt-br/de）各追加 1 张姊妹站卡片，未造重复小节。改动文件：`src/lib/ui-strings.ts`、`src/lib/__tests__/locale-nav.test.ts`（外链豁免站内 locale 前缀断言，属修正本次引入的失败）。普通 follow 外链，未动 sitemap/robots。

## 入站互链（簇内其他站反推）

| 日期 | 来源站点/页面 | 目标（本站被链页面） | 锚文本（对方使用） | 位置 | 凭证 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-09 | randomobject.app `/` 与 `/zh/`（Related tools 小节） | https://fancyfont.tools/ | FancyFont — 182 fancy font styles & nickname frames（zh：FancyFont — 182 款花样字体与昵称边框） | 首页主要内容之后、footer 之前 | randomobject-app commit 727082d / vercel randomobject-paehdm6ek-liwins-projects.vercel.app |
| 2026-12-09 | gridhub.cc `/` 与 `/pt-br/`（Related tools 小节） | https://fancyfont.tools/ | Fancy Font Generator — 182 styles, one-tap copy（pt-br：Gerador de Fontes Fancy — 182 estilos, cópia em um toque） | 首页主要内容之后、footer 之前 | CF Pages 1dfa4609.gridhub-8li.pages.dev，见 drawingtool/seo-ops/BACKLINKS.md |
