# PROJECT_PROFILE — fancyfont.tools

> 由 Autonomous SEO Growth Agent 维护。首次建档：2026-12-02。
> 证据等级标注：**A**=真实数据（API/线上扫描/一手采集）；**B**=有依据估算；**C**=待验证。

## 一、产品认知

| 问题 | 答案 |
|---|---|
| 解决什么问题 | 把普通文字转换成可复制粘贴的花式 Unicode 文字/符号（花式字体生成器） |
| 目标用户 | 社交/游戏用户：Instagram、TikTok、Discord、Roblox、Free Fire、小红书、微信/QQ 等平台昵称与简介装饰 |
| 为什么用 | Unicode 花式字符可直接粘贴进昵称/简介框，无需装字体 |
| 核心价值 | **182 个样式引擎**（引擎数量已模板化到 TDK）+ 多平台适配建议 + 5 语种 |
| SEO 获客页 | 样式页（/styles/*）、平台页（/platforms 类独立路由如 tiktok-fonts）、symbols、缺口新页、learn 指南 |
| 潜在新流量入口 | 编辑器（/fancy-text-editor/，11-23 上线 P1）、symbols 分类、日韩假文词族（竞品轮判定最大缺口） |
| 明显产品缺陷 | 多语种子页覆盖深度不均（见 SITE_MAP）；GA4 未接入（无行为数据） |

## 二、技术栈与部署

- **框架**：Next.js 15 + React 19 + Tailwind 4，`output: "export"` 纯静态导出（2026-11-21 起，ISR 计费归零）
- **语言**：EN（根路径）+ zh `/zh/` + es `/es/` + pt-BR `/pt-br/` + de `/de/`；canonical/hreflang 由应用生成
- **构建门禁**：`npm test`（vitest）→ `npm run typecheck` → `npm run build`
- **部署**：**仓库根 `vercel --prod --yes`（CLI 部署，无 Git 集成）**；部署会上传当前工作区（含未提交文件）
- **域名**：fancyfont.tools；trailingSlash: true；重定向唯一事实来源 `scripts/gen-vercel-redirects.ts` → `vercel.json`，回归脚本 `scripts/verify-redirects.ts`
- **Git**：github.com/liwin-luo/fancyfont，main 分支
- **QC 工具**：`scripts/qc-sweep.mjs`（28 项质检标准，跑 `out/` 静态产物）

## 三、多语言结构（A 类，2026-12-02 sitemap 实测）

| 语言 | URL 数 | 指南路径 | hub |
|---|---:|---|---|
| EN | 82 | /learn/*（25 篇） | /styles/ /symbols/ /platforms/ |
| zh-CN | 60 | /zh/zhinan/*（14 篇） | /zh/styles/ /zh/platforms/ |
| es | 45 | /es/guia/* | /es/styles/ /es/platforms/ |
| pt-BR | 44 | /pt-br/guia/* | /pt-br/styles/ /pt-br/platforms/ |
| de | 42 | /de/anleitung/* | /de/styles/ /de/platforms/ |
| **合计** | **273** | | |

## 四、边界与纪律（来自历史轮次，必须遵守）

1. **新页冻结至 2026-12-10 前后**：11-26 GSC 验证 215 URL 全部判决早于当日部署，存量激活需 1-2 周；冻结期内不排新文章/新页面，只做存量页优化。
2. **指南正文只能链接工具页**（已入仓库惯例）。
3. **TikTok 名称限制 30、用户名 2-24**（官方口径，勿写错）。
4. **每周上限**：新文章 ≤3、新功能 ≤2、页优化 ≤4（上限非 KPI）。
5. **部署纪律**：部署前 `git status` 保留用户未提交修改；只 add 自己的文件；部署后线上 curl 复查。
6. **既有独立自动化**：每周三 10:00 文章自动化（automation-0fb3337f，1 篇/周）——本 Agent 的槽位 B 不重复排文章任务。
