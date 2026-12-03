# MEMORY — Agent 长期记忆（fancyfont）

> 每次执行前必读；执行后更新。硬事实优先于记忆，记忆过期以线上实测为准。

## 运行身份（2026-12-02 起，方案 A 双槽位）

- **槽位 A（复盘排期）**：每周一 12:00，Automation ID：`automation-37f1c465-bfa7-4685-85dd-7e3f366b2e9b`（Active，2026-12-02 创建）
- **槽位 B（队列执行发布）**：每周三 & 周五 16:00，Cron `0 16 * * 3,5`：**Reserved**（平台限制单会话 1 个定时任务，需在本项目新会话按全局台账模板 2 激活并回填 ID）
- 独占本地预览端口：**4323**（4322=drawingtool，4326=freeaudioeditor）
- 全局台账：/Users/luogangming/projects-b/定时任务.md（改档期必须先读后写）
- 总规范：/Users/luogangming/projects-b/系统维护提示词.md；仓库无 AGENTS.md，以 README.md + seo-ops/ 档案 + 本记忆为准

## 项目硬事实

- 部署：仓库根 `vercel --prod --yes`（CLI，无 Git 集成）；**部署连带发布工作区未提交文件** → 部署前必查 `git status`，发现用户在制品与线上不一致时先询问
- 门禁：`npm test` → `npm run typecheck` → `npm run build`；QC 工具 `scripts/qc-sweep.mjs`（跑 out/）
- 站点：5 语种 273 URL（2026-12-02）；182 样式引擎；llms.txt 动态计数
- 用户侧另一自动化：每周三 10:00 文章自动化（automation-0fb3337f）——**槽位 B 不排文章**，避免撞车

## 工作纪律（历轮沉淀，勿再犯）

1. **新页冻结至 ~2026-12-10**：11-26 部署存量激活观察期，期间不排新页/新文章（WEEKLY_PLAN 冻结纪律）。
2. **指南正文只链工具页**；数值必须官方口径，查不到写「以 App 内为准」。
3. **勿重复立案**：镜像页 desc/es-de hub 本地化/39 对高相似（UI 假象）/AASA 404（Apple 探测无害）均已闭环或裁定。
4. **zh-cn 旧路径 308 幽灵条目**出现在 GSC 属正常记账，勿当败品修复。
5. **用户在制品（已解决，2026-12-03）**：roblox-display-name-guide WIP 经用户授权完成度核验（63/63 tests + typecheck/build 0 错 + 7 内链全存在）后由全局窗口发布——commit `b4530d3`，部署 `fontdrafts-36imxix0d`，线上 200/sitemap/IndexNow 200。**部署冻结解除**；规则保留：每次部署前仍须 `git status` 核对，工作区不干净即停。
6. 质检先跑 `scripts/qc-sweep.mjs`；28 项标准见用户钦定质检 rubric。
7. **zh 平台页已达标勿重复立案**：QC 11-24 的「51–62 词薄页」结论已被 11-26 release `140834d` 兑现（12-02 晚实测三页 936–955 中文字符/页，线上渲染 ~5,000 字符）；W-2 以核实完成关闭，后续槽位不要再排 zh 平台页补强。

## 下一轮槽位 A（2026-12-07）重点

1. 读 GSC 新导出（如有）复盘 EXP-2026-11-26-A 前哨数据；判断 12-10 冻结解除口径。
2. christmas-fonts 季节窗口中期检查（窗口至 ~12-25）。
3. 用 100 分模型给 CONTENT_BACKLOG C-1..C-6 重新评分，冻结解除后建新 [TODO]。
4. 提醒用户手动项：GSC sitemap 重提、www CNAME（若仍未处理）。
