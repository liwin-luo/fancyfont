# 08 验证清单(供第二阶段执行后逐项打勾)

## 技术层(改造前后各跑一次,必须零回归)

- [ ] `curl -s -o /dev/null -w "%{http_code}"` 全 sitemap 234 URL 均 200
- [ ] 84 个旧 URL 仍 308 单跳(未被误改回 200/404)
- [ ] 抽样 10 页 canonical 自引用、hreflang 互指完整、meta robots=index,follow
- [ ] sitemap 仍 234 条,无新增/丢失

## P1 改造逐项验证

### hub 页(问题 4)
- [ ] /styles/ /platforms/ ×5 语新增独有数据表(内容非叶子页逐字复用)
- [ ] 渲染检查:新正文在 SSR HTML 中(grep 独有关键句)
- [ ] 30 天:5 个 hub URL 至少 1 个进 Indexed

### 三页族(问题 2)
- [ ] tiny / small / sup-sub 渲染后输出网格两两交集 ≤2 样式
- [ ] 三页各自字形缺口段落保留(small:X 无小型大写 / tiny:q-b-c-d 缺字 / sup-sub:™®)
- [ ] 30 天:tiny-text-generator(en)进 Indexed

### cursive vs italic(问题 3)
- [ ] italic 页无 script/boldScript 输出行;cursive 保留
- [ ] 30 天:两页状态跟踪

### symbols(问题 5,昨日 P0)
- [ ] 每分类有场景/组合示例;与 blank-space 差异化
- [ ] 30 天:进 Indexed

## 域名级信号(问题 1)

- [ ] 每周二记录 GSC Coverage 趋势(B 组 206 应单调下降;C 组 75 应加速下降)
- [ ] A 组导入后建立 indexed 基线,30 天对比
- [ ] C 组 en 4 个新页(crazy-font-generator / nickname-generator / learn/instagram-bio-fonts / learn/nickname-ideas)是否被爬
- [ ] Performance:28 天已编页面的展示/点击变化

## 回滚预案

- P1 均为数据/文案改动,git revert 即可;无 URL/301/sitemap 变更,回滚无遗留。
