# MULTILINGUAL SEO AUDIT — 多语言 SEO 审计

**审计日:** 2026-12-11 | **对象:** en(根路径)/ zh / es / pt-br / de 共 5 个语言,278 URL 全量

---

## 1. 语言目录现状

| 语言 | URL 前缀 | 页数 | html lang | hreflang 代码 | 语言目录路由 |
|---|---|---|---|---|---|
| en | /(根) | 87 | en | en | src/app/(en) |
| zh | /zh/ | 60 | zh-CN | zh-Hans | src/app/(zh) |
| es | /es/ | 45 | es | es | src/app/(es) |
| pt-br | /pt-br/ | 44 | pt-BR | pt-BR | src/app/(ptbr) |
| de | /de/ | 42 | de | de | src/app/(de) |

- **已下线语言:** id(印尼语,Gen-0 旧站遗留)→ 整组 301 并入英文;zh-cn → 整组 301 迁至 /zh/。两者在 GSC 的合计 56 条幽灵记录见 GSC-INDEXING-REPORT。
- **无自动语言跳转:** 全仓 grep 无 Accept-Language/IP 跳转逻辑;语言切换器为纯静态 `<a>` 链接 → Googlebot 可无障碍访问任意语言版本(A 类,代码 + 爬取验证)。

## 2. hreflang 审计(A 类,278 页图谱级严格校验)

| 校验项 | 结果 |
|---|---|
| 双向互指(A 声明 B,B 必须回指 A) | ✅ 0 违例 |
| 自身引用 | ✅ 0 缺失 |
| 目标全部可达 200 | ✅ 0 悬挂(278 页声明的全部目标 URL 均在本站且 200) |
| x-default | ✅ 278/278 存在,全部指向该页面组的英文版(英文不存在时退第一可用语言) |
| 语言代码合法性 | ✅ en/zh-Hans/es/pt-BR/de 均为 BCP47 合法值 |

**hreflang 集群按真实可用语言输出,不虚构缺失语言**(每语言页数不同:87/60/45/44/42,集群大小随之变化是正确行为而非缺陷)。单语页(symbols 等 34 页)输出 en+x-default 同 URL,合法且冗余无害。

**唯一的口径问题(P2):** zh 页 hreflang=`zh-Hans` 但 html lang=`zh-CN`(src/lib/i18n.ts:35,43)。两者各自合法、Google 均能理解,但审计工具常报警;建议统一(倾向 html lang 改 zh-Hans)。

## 3. Canonical 与语言版本关系(A 类)

**不存在任何「多语言页 canonical 到英文页」问题**:278/278 页 canonical 全部自引用(全站爬取实测)。语言组 canonical 由 `src/lib/metadata.ts` pageMetadata() 按当前 locale 生成,never cross-locale。hub/指南索引页等「同 slug 不同路径」页面(如 learn/guia/anleitung/zhinan)通过 pathsByLocale 正确映射,实测 canonical 各指自己。

## 4. 页面本地化质量抽样(A 类,实测)

| 检查项 | 结果 |
|---|---|
| TDK 真实本地化 | ✅ 抽样 /de/(title「Zierfont Generator — 182 Stile & 27 Nickname-Rahmen」)、/es/(「Generador de Letras Bonitas」)、/pt-br/、/zh/(「花式字体生成器」)均为地道当地措辞,非英文直译 |
| 正文语言与 URL 目录一致 | ✅ /de/ 正文德语(Kopieren & einfügen…)、/es/ 西语、/zh/ 中语,爬取抽样确认 |
| H1 本地化 | ⚠️ **/de/ 首页 H1 为英文「Fancy Font Generator」**(P2);es/pt-br/zh H1 均已本地化 |
| hreflang 与 sitemap 一致性 | ✅ 12-10 约定:声明统一走页面 head,sitemap 不带 xhtml:link;两处数据源同源(sitemap-entries/availableLocales),实测无矛盾 |

**各语言内链子树健康度(A 类):** 以各语言首页为根 BFS:zh 60 页/es 45/de 42/pt-br 44 **全部可达**,最大深度 2 → 每个语言是一个自洽的站内结构,不存在「翻译页是孤岛」问题。

## 5. 各语言独立诊断(结合 11-19 GSC 数据,B 类历史数据)

| 语言 | 技术层 | 本地化质量 | 11-19 滞留率 | 诊断 |
|---|---|---|---|---|
| en | ✅ | 原生 | **74%(最高)** | 非内容问题;域名级重评估首当其冲;en 迁移页群文案偏薄是次要项 |
| zh | ✅ | ✅ 深度本地化(含中文平台页 douyin/xiaohongshu 等 9 页) | 31%(最低) | 状态最好;zh-Hans/zh-CN 口径 P2 |
| es | ✅ | ✅(letras bonitas 等地道用词) | 56% | 技术无缺口;es/de styles 子页扩充是增长机会(12-07 周报已列) |
| pt-br | ✅ | ✅ | 45% | 同上 |
| de | ✅ | ⚠️ H1 未本地化(仅首页) | 38% | anleitung 指南目录命名地道;P2 修 H1 |

**「结构高度相似的镜像页」检查:** 各语言版本共享模板与版式,但 TDK/正文/H1 为逐语言手写(scontent/ 目录按语言拆分 + tdk-budget 测试门禁保证唯一性)。这类「同构多语言」是标准国际化形态,不是 doorway——Google 对其按 hreflang 集群正常处理;当前滞留与镜像结构无关(en 74% 佐证)。

## 6. 结论

1. 多语言技术层(hreflang/canonical/语言目录/html lang/无自动跳转)为**全绿**,不存在「其他语言收录少」的技术解释;
2. 语言间收录差异的主导因素是**域名级重评估的随机/梯度释放**,en 反而最差;
3. 可执行的多语言优化只有 3 个小项:de 首页 H1 本地化(P2)、zh 口径统一(P2)、es/de/pt-br styles 子页扩充(增长项,已有规划)。
