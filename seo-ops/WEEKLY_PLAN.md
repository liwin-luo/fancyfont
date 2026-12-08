# WEEKLY_PLAN — 本周队列（2026-12-07 ~ 2026-12-13）

> 排期：2026-12-07 槽位 A（全局任务 1 批次 1）。队列规则：槽位 B 按优先级领 1–2 项执行；完成改 `[DONE]`；高风险改 `[BLOCKED]` 等人工审批。
> **配额（全局表）**：新文章 = 1（**由用户侧周三 10:00 文章自动化承载，Agent 槽位不排文章卡**，MEMORY 硬事实防撞车）；技术/页优化 ≤ 1；版本控制备份等零文件改动卫生项不占优化配额。
> **部署门禁（保留）**：每次部署前必查 `git status --porcelain`，工作区不干净即停。12-07 检查结果：干净 ✅。
> **新页冻结纪律**：存量激活观察期至 ~12-10；因 Agent 侧无 GSC 凭证、检查点无数据可读，**本周期不排任何新页/新文章卡**，冻结视为顺延至下一周期复核。

## [TODO] 队列

### SYNC-01 [TODO] 版本控制备份 · push 12-03 信息增益两笔 commit（P1）
- **类型**：仓库卫生/备份（零文件改动、零部署，不占优化配额）
- **对象**：本地 `main` 领先 `origin/main` 的 2 个 commit：`a019431`（CNI 真被拒组 7 页信息增益）+ `601471d`（Pending 滞留组 9 页信息增益）
- **证据（A 类，12-07）**：`git log origin/main..main` 确认 2 commits 未 push；线上内容标记（`/de/aesthetic-fonts/` 含 DIN 5008、`/es/gothic-fonts/` 含 Muñoz、`/gothic-fonts/` 含 glitch 选型段）证明**内容已上线生效**，仅缺版本控制备份。
- **动作**：`git push origin main`；不改动任何文件、不触发部署（本站无 Git 集成部署）；若 push 遇网络中断按 freeaudioeditor 先例重试并如实记录。
- **验收**：`git log origin/main..main` 为空；`git status` 仍干净；零文件 diff。
- **评分**：—（卫生项，成本极低、消单一风险）。

### O-3 [TODO] 页优化 · 大图压缩第二梯队（P2）
- **类型**：页优化（1/1）
- **对象**：`public/ai/style-chicano.jpg`（155K）、`public/ai/style-cursive.jpg`（129K）、`public/ai/style-elegant.jpg`（127K）（12-07 本地实测）
- **做法**：照抄 W-1 已验证模式——ffmpeg 原地压缩（JPEG `-q:v 4`），路径/尺寸不变，零 .ts 改动；压缩前后 Read 目检三张。
- **证据**：W-1 同模式实测 -36%~-60%、合计 -407KB（12-02 上线验收）；本梯队三张合计 ~411KB，预计可再省 ~150-250KB。
- **验收**：门禁 `npm test && npm run typecheck && npm run build` 全绿；4323 预览 390×844 三张图所在页无横向溢出、解码正常；`git status` 仅含三张图变更；部署前照例 `git status` 门禁；线上复查字节数下降且页面 200；IndexNow 提交受影响页面 URL。
- **评分**：65/100（延续型低风险技术优化）。

## 文章配额承载说明（非 Agent 卡）

- 新文章配额 1 = 用户侧周三（12-09）10:00 文章自动化（automation-0fb3337f）产出；Agent 只观察、不预产、不建执行卡（MEMORY 纪律 #：防撞车）。产出后按惯例由用户授权核验或走既定流程上线。

## 观察项（非队列，不动代码）

- **OBS-1**：12-10 冻结检查点——GSC 存量激活（11-26 批次 29 页）评估。Agent 无凭证：若届时 `GSC_HISTORY/` 仍无新导出，冻结顺延并在下一周期周报标注「无法评估」。
- **OBS-2**：christmas-fonts 季节窗口中期检查（窗口至 ~12-25；12-07 抽查 200 正常）。
- **OBS-3**：roblox 文章收录与首展（EXP-2026-12-02-A，评估 12-16，只观察）。
- **OBS-4（新增）**：12-03 信息增益 16 页的重爬与收录表现（建议登记 EXP-2026-12-03-A；同样依赖 GSC 导出）。

## 冻结解除后候选（下一周期检查点复核后重新评分建卡，本周期不建）

- C-1 es styles 子页 +2（另有 de/pt-br 扩充与 O-4 内链均衡随批处理）→ 详见 CONTENT_BACKLOG。

---

## Completed — 上一周期（2026-12-02 ~ 12-06，已压缩归档）

| 状态 | ID | 任务 | 结果 |
|---|---|---|---|
| `[DONE]` | W-1 | 大图压缩第一批 3 张（ig-profile/discord-chat/style-decorated，-407KB） | 12-02 部署上线验收（`fontdrafts-92knsdk6d`） |
| `[DONE]` | W-2 | zh 平台页补强 → 核实关闭（薄页前提已被 11-26 release 兑现） | 零改动零部署（12-02） |
| `[DONE]` | 部署冻结 | 12-03 经完成度核验解除；git status 硬门禁规则保留 | roblox 文章上线 `fontdrafts-36imxix0d` |
| `[DONE·计划外]` | 12-03 信息增益 | CNI 真被拒组 7 页 + Pending 滞留组 9 页（`a019431`/`601471d`） | 线上已生效；**未 push、未入 EXECUTION_LOG** → 转入本周 SYNC-01 |
