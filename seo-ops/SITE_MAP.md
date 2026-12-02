# SITE_MAP — fancyfont.tools

> 建档：2026-12-02，来源：线上 sitemap.xml 实抓（A 类）。共 273 URL。

## 一、EN（82 URL）

| 分类 | 数量 | 说明 |
|---|---:|---|
| 首页/关于/法务 | 4 | / /about /contact /privacy /terms |
| 样式引擎页（/styles 之外独立路由） | ~40 | cursive/bold/gothic/small/aesthetic/cute/bubble/strikethrough/zalgo/upside-down/tiny/superscript-subscript/medieval/japanese/korean/signature/roblox-name/pubg-name/free-fire-name/stranger-things/preppy 等（每页 1 URL） |
| Hub | 3 | /styles/ /symbols/ /platforms/ |
| 平台页 | ~12 | tiktok/instagram/discord/whatsapp/youtube/twitter/facebook + berry-avenue/adopt-me + game 类 |
| learn 指南 | 25 | 含 11-22 批（yellow-font-tiktok/dyslexia/serif/iphone/lookalikes）+ 12-02 roblox-display-name-guide |
| 编辑器 | 1 | /fancy-text-editor/（11-23 P1 上线） |
| 其他 | 1 | /blank-space/ |

## 二、zh-CN（60 URL）

- 首页+法务 4；样式页 ~23（cursive…italic-text-generator 等）；平台页 ~17（含 douyin/xiaohongshu/weibo/wechat/qq/bilibili 本土平台）；/zh/styles/ /zh/platforms/ hub 2；zhinan 指南 14。

## 三、es（45）/ pt-BR（44）/ de（42）

- 结构同构：首页+法务 + 样式子页（es 7 / pt-br 6 / de 5，11-26 批）+ 平台页 + guia/guia/anleitung 指南 + hub。
- **缺口**：es/de/pt-br 样式子页数远低于 EN ~40 → 长期内容缺口（见 CONTENT_BACKLOG）。

## 四、页面健康抽查（2026-12-02 线上实测，A 类）

| 检查 | 结果 |
|---|---|
| 首页 HTTP | 200，1.8s |
| robots/sitemap | 正常，sitemap 已声明 |
| canonical | /symbols/ 等抽查正确 |
| 页面级 hreflang | 首页 5+1 完整；learn 页 5+1 完整；/symbols/ 仅 EN+x-default（无对应语种页，正确省略） |
| JSON-LD | /symbols/ 8 个（Organization/WebApplication/FAQPage/HowTo/BreadcrumbList） |
| es/de styles hub | title/H1/正文/meta desc 均已本地化（11-26 部署生效） |
| 镜像页 meta desc | zh 平台页 6 页 + 四语种 styles hub 抽查全部存在（11-24 轮遗留项已闭环） |
| roblox 新文（用户在制品） | 线上 200，hero 图 200，与工作区源码一致 |

## 五、结构性观察

1. /symbols/ 仅 EN → 四语种 symbols 页是潜在新页机会（**冻结期内不排**，12-10 后评估）。
2. es/de/pt-br styles 子页数量缺口大 → 存量市场深度不足的根因之一。
3. 内链破孤岛已随 11-26 部署完成（es7+pt-br6+de5+zh11=29 页）。
