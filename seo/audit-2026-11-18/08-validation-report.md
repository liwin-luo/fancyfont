# 08 验证报告

验证时间：2026-11-19（部署完成 ~2 分钟后）｜ 部署 URL：fontdrafts-r4tn1alw4 → alias fancyfont.tools

## SEO 验证（✅ 线上实测）

| 项 | 结果 |
|---|---|
| 7 个代表页 HTTP 状态 | 全部 200（/、/symbols/、/blank-space/、/es/guia/whatsapp-fonts-guide/、/about/、/llms-full.txt、/sitemap.xml） |
| sitemap.xml | 234 条（233+新 es 指南），本地与线上一致 |
| robots.txt | 未改动，维持原状（已验证正常，本日无变更） |
| canonical/hreflang | 未改动（本轮全部为内容级修改，零 URL 变更） |
| 404 处理 | 未改动 |
| Title 更新生效 | /symbols/ 线上 title = `Text Symbols & Cool Symbols — Copy and Paste (388)` ✅ |
| SSR | 新增的符号分类区、hub 总表、平台 qualifier H2、指南 TOC 全部为服务端渲染 HTML（curl 可见）✅ |
| JSON-LD | symbols/blank-space 各新增 HowTo+BreadcrumbList；about 5 语新增 Organization ✅ 线上可见 |

## 内容/GEO 验证（✅ 线上实测）

- /symbols/：18 个分类锚点 id（`id="hearts"` 等）+ "open in tool" 链接 + 组合分区均在服务端 HTML ✅
- /blank-space/：三字符对比表 + U+3164 码点文本 ✅
- /platforms/：限制总表（"Approximate limit" 列）✅
- /discord-fonts/：3 个 qualifier H2（"Bold fonts on Discord" 等）✅
- /zalgo-text/：blur 诚实小节 ✅；/cursive-fonts/：字母表（引擎生成）+ 图片诚实段 ✅
- 首页 5 语定义模块（"What is fancy text?"）✅
- /learn/what-are-unicode-fonts/：TOC（"On this page"）✅
- llms-full.txt：含指南正文（121 个 `####` 节标题）+ 两工具页条目 ✅
- 无关键词堆砌：新增文案全部为既有事实的重排/扩写；无新功能承诺；边界声明照旧 ✅

## 功能验证

- `npx tsc --noEmit` 通过；`vitest` 48/48 通过（含 TDK 预算测试 FONT-TDK-06：title ≤60/description ≤160/唯一性）
- `npm run build` 通过，全站静态预渲染成功
- 工具交互零改动（symbols/blank-space 工具组件未触碰）
- 内链零断链：新增链接全部指向注册表已有 slug（extraSections 链接走 lp() 生成）
- 临时审计测试文件已删除，不留 CI 外网依赖

## 数据验证（❓待观察，不作声明）

- GSC 11-23 基线报告照常产出；本轮修改的展示/点击变化**只记录、不宣称**
- 需要观察的组：
  1. /symbols/ 是否开始承接 `text symbols` / `cool symbols` 查询
  2. discord/twitter/whatsapp qualifier 词（`discord font bold` 类）是否进查询表
  3. es whatsapp 指南的 es 查询承接（`cambiar letras de whatsapp` 族）
  4. tiny-text ↔ superscript-subscript 查询重合 → **11-23 裁决输入**
  5. gothic/medieval/dark/chicano 四页组查询互斥性

## 遗留事项

1. `seo/产品事实底稿.md` 需修订：删除 PNG 导出条目（新站无此功能）、更新页数/指南数（en 16→17 篇、sitemap 234 条）（未代改，待确认）
2. P1-8 裁决材料：11-23 GSC 基线
3. P2-6 nickname"从名字生成"：需产品授权后另立任务
4. 下一轮可选：es/pt qualifier 段的本地化（本轮只做了英文版 extraSections）
