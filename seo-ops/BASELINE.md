# BASELINE — fancyfont.tools

> 建档：2026-12-02。所有数据标注证据等级与采集日期，禁止把缺失当 0。

## 一、GSC 表现基线（A 类：人工 UI 导出，seo/gsc-2026-11-04/）

窗口 **2026-10-26 → 11-03**（手动导出，桌面端分页截图/JSON，**可能非全量**）：

| 指标 | 值 | 备注 |
|---|---:|---|
| 查询总数 | 363 | 「11-20 of 363」分页标签 |
| 有展示页面数 | 156 | 「1-10 of 156」 |
| 点击（部分导出） | ~12 | Mobile 12 + Tablet 1；Desktop 分页缺失 → 实际略高，**非全量** |
| 展示（部分导出） | ~1,050 | Mobile 857 + Tablet 115 + 国家表 top 部分求和 |
| Top 查询 | letras coquette 3/86；fonts for berry avenue 2/116 | es/pt-br 词主导 |
| Top 页面 | /pt-br/coquette-font-generator/ 5/160；/berry-avenue-fonts/ 4/317 | |
| Top 国家 | 巴西 7/480；美国 3/422；墨西哥 2/137 | es+pt-BR 市场领先 |
| 设备 | Mobile 12/857；Tablet 1/115 | 移动主导 |

## 二、索引状态时间线（A 类，历轮审计）

| 日期 | 事件 |
|---|---|
| 2026-11-10 | 单日 Indexed 187→74（**-61%**），域名接管触发的整站重评估坐实（audit-2026-11-19） |
| 2026-11-19 | 新站仅 33 页编入（pt-br/es 先行）；CNI 206 中 84 为 308 正常记账 |
| 2026-11-26 | 215 URL 验证 0/30 通过，**全部判决早于当日部署**；zh-cn 条目 308 幽灵勿当败品；新页冻结 1-2 周转存量激活 |

**当前判定**：站点处于「域名重评估 + 存量激活」观察期，预计 **2026-12-10 前后**可开始读出 11-26 部署（29 页本地化+破孤岛）的真实效果。在此之前索引数据波动不作为策略失败证据。

## 三、页面基线（A 类，2026-12-02 sitemap 实测）

- sitemap 273 URL（EN 82 / zh 60 / es 45 / pt-br 44 / de 42）
- robots.txt：全放行 + 显式允许 13 家 AI 爬虫；sitemap 声明正常
- llms.txt / llms-full.txt 存在（llms 动态计数已生效）
- 首页 hreflang 5 语种 + x-default 完整；learn/hub 页 canonical+hreflang 正确
- /symbols/ 仅 EN 一页（zh 无对应页，hreflang 正确省略）→ 机会进 Backlog
- 结构化数据抽查（/symbols/）：Organization / WebApplication / FAQPage / HowTo / BreadcrumbList 全齐

## 四、技术性能基线

- PSI API 匿名配额 429（**C 类待验证**；用户侧 pagespeed.web.dev 手测通道备用）
- 大图存量（A 类，2026-12-02 本地扫描）：ig-profile.png 314K、discord-chat.png 220K、style-decorated.jpg 227K（→ 本轮压缩，见 WEEKLY_PLAN）

## 五、GA4 / Bing

- GA4：站点未接入（源码无 gtag）→ 无行为数据，**C 类**；埋点方案待用户拍板
- Bing Webmaster：未发现站点侧验证标记；无数据通道，**C 类待验证**
