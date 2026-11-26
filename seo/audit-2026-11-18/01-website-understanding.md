# 01 网站整体理解 — fancyfont.tools

审计日期：2026-11-18 ｜ 方式：源码（根目录 `src/`，`sites/fontdrafts` 经核实非独立副本、无差异文件）+ 线上 curl 实测
证据标记：✅已验证 ｜ 🔶数据推断 ｜ 💡经验建议 ｜ ❓待验证

## 1. 网站定位

✅ 免费在线 **Unicode 花式文本生成器**：把普通文本转成可复制粘贴的 Unicode 风格字符（182 样式 + 27 昵称装饰框），服务社交媒体昵称/简介/游戏 ID 场景。明确不做：字体文件下载、账号、数据上传、PNG 承诺、AI 托管调用（事实底稿 `seo/产品事实底稿.md`）。

## 2. 核心用户与任务

| 用户群 | 任务 | 承接页面 |
|---|---|---|
| 社交用户（IG/TikTok/Discord/WhatsApp…） | 换昵称/简介字体 | 22 个平台页 |
| 游戏玩家（Roblox/Free Fire/PUBG/COD/Fortnite…） | 起带装饰的游戏名 | 9+ 游戏页 |
| 风格搜索者（cursive/gothic/coquette…） | 专用风格转换 | 28 个风格页 |
| 信息型用户 | 怎么做/为什么乱码/会不会封号 | 18 篇指南 |
| 找符号/空白字符 | 复制单个符号/隐形字符 | /symbols/ /blank-space/（EN 独有） |

## 3. 页面清单（✅ 全量核对，非抽样）

| 类型 | 唯一 slug | 本地化 URL 数 | 语言覆盖 |
|---|---|---|---|
| 首页 | 1 | 5 | 全 5 语 |
| 风格工具页 | 28 | 102 | 11 页×5 语、1 页仅 zh、10 页×4 语、6 页仅 en |
| 平台页 | 22 | 58 | 2 页×5 语、12 页混合、5 页仅 zh、2 页仅 en |
| 指南 | 18 题 | 36 | en 16、zh 8、es/pt/de 各 4 |
| Hub（styles/platforms/guides） | 3 | 15 | 全 5 语 |
| 法务/信息 | 4 | 20 | 全 5 语 |
| symbols / blank-space | 2 | 2 | 仅 en |
| **合计** | **77** | **238**（线上 sitemap 233 ✅，差额为近期新增页未入 sitemap lastmod 口径，见 07 号报告技术节） | |

**注意：sitemap 实测 233 条 vs 注册表推算 238 条**——已验证存在差异，具体缺口需 diff sitemap 与注册表后确认（❓列入待验证）。

## 4. 主题架构（✅）

```
首页（辐射中心）
├── /styles/ hub ── 28 风格页（5 组分类）
├── /platforms/ hub ── 22 平台页（社交 11 / 游戏 9 / 聊天 2）
├── /learn/ hub ── 18 篇指南（en 为主，es/pt/de 各 4 篇镜像）
├── /symbols/ /blank-space/（en 独立工具页，游离于两大 hub 之外）
└── 法务页 ×4
```
URL 扁平（`/cursive-fonts/`、`/instagram-fonts/` 直挂根路径），面包屑提供层级。hreflang 每页按实际可用语言输出，x-default→en，已线上验证 ✅。

## 5. 核心竞争力（✅ 源码可证）

1. **诚实边界声明体系**：全站"约/未实测/以游戏内为准"、不虚标样式数（竞品普遍虚标 400+/50K+）。
2. **真数据工具**：388 符号/18 分类、182 样式、码点计数、兼容性报告、zalgo 清洗器。
3. **GEO 基建领先**：llms.txt + llms-full.txt、16 个 AI 爬虫显式 Allow、每页 FAQPage+WebApplication+HowTo JSON-LD。
4. **5 语种本地化**（非机器直译，es/pt 用本地词形 letras bonitas/letras diferentes ✅ 已核）。
5. **指南信息增益**：平台规则/无障碍/封号风险等竞品几乎不做的题目。

## 6. 架构存在的问题

| 问题 | 影响 | 级别 |
|---|---|---|
| ① /symbols/ /blank-space/ 游离于 hub 网格之外，且无面包屑（✅ 源码证实） | 内链权重与抓取发现路径弱于其他页 | P1 |
| ② 两大 hub 正文各只有 1 句话（✅） | hub 无承接能力，浪费 0.9 priority | P1 |
| ③ 内链图稀疏：NEIGHBORS 表只覆盖 ~15 个 slug、多数页仅 1 条上下文链接（✅ contextual-links.ts） | 中尾页权重积累慢 | P1 |
| ④ en 独有页（japanese/korean/medieval/signature/superscript/twitter/minecraft 等 8 页）无 hreflang 兄弟 | 非英语市场无法承接，但属有意策略（先验证再翻译）🔶 | P2 |
| ⑤ 语义重叠页组（blackletter 4 页、small-text 3 页、script 3 页、nickname 4 页） | 蚕食风险，依赖 GSC 查询重合裁决 | P1（监控项） |
| ⑥ sitemap 233 vs 238 差异 | 新页发现延迟 | P0 技术核对项 |

## 7. 与既有 SEO 资产的衔接

- `seo/keyword-intent-map.md`（10-29）引用的旧 slug（如 `/fancy-text-generator/`、`/cursive-text-generator/`）已被新扁平结构取代（现 `cursive-fonts` 等）——**意图地图需按新 slug 重映射**，否则 GSC 回填会对不上页。💡
- 11 月 KP 聚类与竞品二轮报告（`keyword-analysis/`）中的 P0 缺口页**已大部分建成**：japanese/korean-font-generator、medieval-fonts、signature、superscript-subscript、twitter-fonts、minecraft-fonts ✅ 均已在注册表。仍**未落地**的：zalgo 页 blur 小节、symbols 按美学分区、whatsapp es 指南、es discord 指南、平台页 style-qualifier 锚点、nickname"从名字生成"模式（✅ grep 证实未实现）。
