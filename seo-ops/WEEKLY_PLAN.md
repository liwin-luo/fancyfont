# WEEKLY_PLAN — 本周队列（2026-12-01 起）

> 队列规则：槽位 B（周三&周五 16:00）按优先级领 1–2 项执行；完成改 `[DONE]`；高风险改 `[BLOCKED]` 等人工审批。
> 本周特殊纪律：**新页冻结期（至 ~2026-12-10）**，只排存量优化，不排新文章/新页面。
> 周上限：新文章 ≤3（本周 0，文章归周三 10:00 独立自动化）、新功能 ≤2（本周 0）、页优化 ≤4。

## [TODO] 队列

### W-1 [DONE] 页优化 · 大图压缩（P1）——2026-12-02 首轮执行完成
- **对象**：`public/guides/ig-profile.png`（321K）、`public/guides/discord-chat.png`（225K）、`public/ai/style-decorated.jpg`（233K）
- **做法**：ffmpeg 原地压缩（路径/尺寸 1200×675 不变，零 .ts 改动）；PNG 调色板量化（dither=none），JPEG -q:v 4 重压；压缩前后 Read 目检三张全部无明显劣化。
- **实测结果**：ig-profile 321K→129K（-60%）、discord-chat 225K→95K（-58%）、style-decorated 233K→148K（-36%），**合计减 407KB**；63 测试/typecheck/build 全绿；4323 预览 390×844 三页无横向溢出、图片解码 1200×675 正常；已随当日部署上线，线上复查见周报第 5 节。
- **评分**：78/100（搜索需求 10/产品相关 20/SERP 10/现状 12/用户价值 12/成本风险 14——高置信低风险技术优化）。

### W-2 [DONE] 页优化 · zh 平台页正文补强 2 页（P2）——2026-12-02 晚核实关闭（零改动零部署）
- **对象**：原计划从 /zh/douyin-fonts/、/zh/xiaohongshu-fonts/、/zh/weibo-fonts/ 中按 11-24 QC 报告选 2 个最薄页
- **核实结论**：**前提已过时**——QC 的「51–62 编辑词/页」测量于 11-24，早于 11-26 的 29 页 release（commit `140834d`，含 platform-pages-zh-cn 富内容：intro×2 + 场景 extraSection×3 段 + FAQ×5 + limits/compat/steps）。本窗口实测：douyin 955 / xiaohongshu 936 / weibo 951 中文字符（本地编辑数据），线上 /zh/douyin-fonts/ 渲染 4,992 中文字符——三页全部远超 QC 目标 ≥150 编辑词
- **处置**：三页均达标，无需再改，卡片按核实完成关闭；未动任何文件、未部署
- **附带发现（重要）**：工作区存在用户在制品（`M src/lib/content/guides-en.ts` + 未跟踪 roblox 文章素材，即 MEMORY 纪律 #5 的 roblox-display-name-guide）——按 MEMORY 硬规则「部署连带发布未提交文件，先询问」，本窗口**放弃任何 fancyfont 部署**；待用户在制品提交或确认后，后续窗口方可正常发布
- **评分**：70/100（执行时修正为「核实型完成」：置信 High——A 类实测数据直接证伪薄页前提）

## 观察项（非队列，不动代码）

- **OBS-1**：12-10 前后读取 GSC 存量激活情况（11-26 部署 29 页 + roblox 文章），决定冻结期是否解除 → 下一轮槽位 A 优先复盘。
- **OBS-2**： christmas-fonts 季节页表现（窗口 ~33 天，至 12-25）。
- **OBS-3**：用户在制品 roblox 文章的收录与首展（勿改动该文件，仅观察）。

## 冻结解除后候选（12-10 槽位 A 重新评分，本轮不建卡）

- C-1 es styles 子页 +2 → 详见 CONTENT_BACKLOG。
