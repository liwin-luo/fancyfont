# INTERNAL LINK AUDIT — 内部链接结构审计

**审计日:** 2026-12-11 | **方法:** 278 页全站爬取,提取每页内链,构建全站链接图(BFS 点击深度 + 入链/出链统计)

---

## 1. 链接结构总览(A 类)

- 首页(en)出链 46 条;导航=buildNav 按语言过滤,页脚=样式 7+平台 8+指南 5+法务 4(en 额外 3 个专属工具),hub 中间层 8 个(5 styles + 3 platforms 分组)
- 相关推荐三层:页面注册表 related(每页 4-5 条)+ 手工邻接表 NEIGHBORS(每页 ≤3 条,为「破孤岛」设)+ 指南 appearOn 双向链接
- 深度分布(BFS 自 en 首页):**d0×1 / d1×44 / d2×174 / d3×57**,最大点击深度 3 ✅

## 2. 关键发现:2 个零内链孤岛页(P1)

| URL | 内链数 | 备注 |
|---|---|---|
| https://fancyfont.tools/font-changer/ | **0** | 12-10 新页 |
| https://fancyfont.tools/star-symbols/ | **0** | 12-10 新页;GSC 截图「Referring page: None detected」与本数据互证 |

- 同批另外 3 个新页(new-year-fonts/y2k/snapchat)有 2 条内链,仅这 2 页遗漏;
- 全站其余 276 页全部可达,各语言子树自其首页 100% 可达(最大深度 2)。
- **修复:** contextual-links.ts NEIGHBORS + footer en-only 区 + 互为 related(见 FIX-IMPLEMENTATION-PLAN P1)。

## 3. 入链最少页面 Top(权重偏低的页,均可达)

| 页面 | 内链 | 判定 |
|---|---|---|
| new-year-fonts / y2k / snapchat-fonts | 各 2 | 新页,内链会随 hub/related 逐步积累 |
| zh/zhinan/japanese-korean-style-text | 3 | 指南,appearOn 机制覆盖 |
| twitter-fonts | 3 | en 平台页 |
| superscript-subscript-generator / medieval-fonts / korean-font-generator / christmas-fonts / learn/lingojam-alternatives | 各 4 | 正常水位 |

## 4. 跨语言链接形态(A 类)

- 语言切换器:对等翻译链到该页,无翻译时链到该语言首页(locale-nav-resolve)→ 不产生虚假互链;
- 各语言版本的内链均在本语言子树内 → 语言之间不混流,与 hreflang 集群一致;
- 中文专属页(douyin 等 6 平台页)仅 zh 有版本,对应英文搜索意图暂无落地页(11-19 已立案,增长机会非缺陷)。

## 5. 发现与建议汇总

| # | 级别 | 发现 | 建议 |
|---|---|---|---|
| 1 | P1 | font-changer/star-symbols 零内链 | 补 3 处内链(邻接表/footer/互为 related) |
| 2 | P2 | 5 个指南 hub 不入 sitemap 但有内链(可达 d1-d2) | 维持现状;补正文后入 sitemap |
| 3 | 观察 | 季节页 christmas/new-year 内链会随 1 月撤下动作需要同步清理 | 与季节页生命周期一并处理 |
| 4 | ✅ | 首页→hub→叶子→指南的层级完整;面包屑+BreadcrumbList JSON-LD 全站覆盖 | 无需行动 |

**结论:** 除 2 个新页孤岛外,内链结构完整、深度健康(≤3)、语言子树自洽;「不要仅靠 sitemap 解决发现」的检查结果 = sitemap 与内链双通道各自成立,仅新页批次存在补链遗漏。
