# GSC_HISTORY — 快照索引

> GSC 无 API 通道，依赖人工导出。每份导出按日期归档并在此登记。

| 快照日期 | 窗口 | 位置 | 内容 | 来源 |
|---|---|---|---|---|
| 2026-11-04 | 2026-10-26→11-03 | seo/gsc-2026-11-04/raw/ | queries/pages/countries/devices JSON+UI 快照 | 用户/Agent UI 导出 |
| （引用） | 各轮审计 | seo/audit-2026-11-18/19/24 | 索引状态/CNI/验证判决 | 审计轮 |
| 待补 | 2026-12-07 起每周 | seo-ops/GSC_HISTORY/YYYY-MM-DD/ | Performance 导出（queries+pages 至少前 50） | 槽位 A 运行时提示用户提供；未提供则如实标注复用旧数据 |

## 导出最小规格（供用户操作）

GSC → performance → Search results → 日期范围近 28 天 → 导出「查询」与「页面」各前 50 行（CSV/截图均可），放入本目录对应日期文件夹。
