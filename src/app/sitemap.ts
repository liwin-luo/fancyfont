// 站点地图:条目构建逻辑在 src/lib/sitemap-entries.ts(与按语言拆分的子
// sitemap 共用同一事实来源)。这里只挂 Next 的 metadata route。

import { buildSitemapEntries } from "@/lib/sitemap-entries";

// output: "export" 要求 route handler 显式声明静态。
export const dynamic = "force-static";

export default function sitemap() {
  return buildSitemapEntries();
}
