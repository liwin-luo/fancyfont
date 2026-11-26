// 生成 vercel.json 的 redirects 配置。
// 站点改为 output: "export" 纯静态导出后,next.config 的 redirects() 不再
// 受支持(export 构建直接报错),重定向改由平台层 vercel.json 承接。
//
// 本脚本是重定向的唯一事实来源:改重定向 → 改这里 → 重跑脚本 → 提交产物。
// 用法:npm run gen:redirects(即 npx tsx scripts/gen-vercel-redirects.ts)
//
// 细节:
// - vercel.json 的 redirects 与 trailingSlash 规范化的先后顺序平台未承诺,
//   因此每个字面 source 生成「无尾斜杠 + 有尾斜杠」两个变体双保险;
// - permanent: true 在平台层是 301(Next 侧是 308),同为合法永久重定向。

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

type Redirect = { source: string; destination: string; permanent: boolean };

// ── 以下逻辑整体搬自原 next.config.ts redirects(),语义不变 ──

// 新站内部迁移:中文从根路径迁到 /zh/ 后,旧根级地址重定向到新位置。
const zhOnlyPages = [
  "decorated-nicknames",
  "douyin-fonts",
  "xiaohongshu-fonts",
  "weibo-fonts",
  "wechat-fonts",
  "qq-fonts",
  "bilibili-fonts",
];

// 旧站(线上 fancyfont.tools)链接保护。旧站 URL 前缀:/(en)、/es/、
// /pt-br/、/zh-cn/、/id/;新站英文在根路径、中文前缀改为 /zh/,印尼语下线
// (流量并入英文)。换了 slug 的旧页 → 新页;迁移后保留原 slug 的 18 个
// 落地页(symbols、blank-space、facebook-fonts、chicano-font-generator 等)
// 不在表里——新站直接以同路径接住,零重定向。
const legacyPathChanges: [string, string][] = [
  ["/fancy-text-generator", "/"],
  ["/gaming-name-generator", "/game-name-generator/"],
  ["/mcp", "/"],
  ["/cursive-text-generator", "/cursive-fonts/"],
  ["/gothic-text-generator", "/gothic-fonts/"],
  ["/bold-text-generator", "/bold-fonts/"],
  ["/bubble-letters-generator", "/bubble-fonts/"],
  ["/small-caps-generator", "/small-fonts/"],
  ["/strikethrough-text-generator", "/strikethrough-text/"],
  ["/glitch-text-generator", "/zalgo-text/"],
  ["/upside-down-text-generator", "/upside-down-text/"],
  ["/aesthetic-text-generator", "/aesthetic-fonts/"],
  ["/cute-font-generator", "/cute-fonts/"],
  // 旧 /learn/ 文章 → 新指南(旧站 learn 仅英文)
  ["/learn/unicode-fonts-vs-real-fonts", "/learn/what-are-unicode-fonts/"],
  ["/learn/fancy-fonts-in-username", "/learn/fancy-text-usernames/"],
  ["/learn/fancy-fonts-character-limit", "/learn/name-length-limits/"],
  ["/learn/fancy-fonts-accessibility", "/learn/screen-reader-safety/"],
  ["/learn/fonts-on-discord", "/learn/discord-fonts-guide/"],
  ["/learn/fonts-for-your-instagram", "/learn/instagram-bio-fonts/"],
  ["/learn/fonts-for-social-media", "/learn/name-length-limits/"],
  ["/learn/fancy-fonts-on-tiktok", "/tiktok-fonts/"],
  ["/learn/cursive-fonts", "/cursive-fonts/"],
  ["/learn/gothic-blackletter-fonts", "/gothic-fonts/"],
  // 旧站线上实际存在的 4 篇 learn 文章
  ["/learn/change-instagram-bio-font", "/learn/instagram-bio-fonts/"],
  ["/learn/pubg-free-fire-stylish-name", "/pubg-name-generator/"],
  ["/learn/roblox-display-name-rules", "/roblox-name-generator/"],
  ["/learn/twitch-display-name-fancy-text", "/game-name-generator/"],
];

// 目标页在 es/pt-br/zh 都有本地化版本的才展开语言前缀;learn 等旧站本就
// 仅英文的内容不展开(game-name-generator 无 es/pt-br 版,es/pt-br 单独
// 指向 free-fire)。zh-cn 旧前缀映射到新 /zh/;id 一律并入英文目标。
const multilangDests = new Set([
  "/",
  "/cursive-fonts/",
  "/gothic-fonts/",
  "/bold-fonts/",
  "/bubble-fonts/",
  "/small-fonts/",
  "/strikethrough-text/",
  "/zalgo-text/",
  "/upside-down-text/",
  "/aesthetic-fonts/",
  "/cute-fonts/",
]);

// 迁移落地页:16 个注册表页已有 es/pt-br 版(es/pt-br 地址直达本地页,
// 不再跳英文);仅英文的工具页(symbols/blank-space)四个语言都先跳英文页;
// zh-cn 与 id 一律先跳英文页(等 zh 本地化后再调整)。
const migratedRegistryPages = [
  "adopt-me-fonts",
  "berry-avenue-fonts",
  "cod-name-generator",
  "fortnite-name-generator",
  "facebook-fonts",
  "youtube-fonts",
  "cool-font-generator",
  "elegant-font-generator",
  "dark-font-generator",
  "heart-font-generator",
  "coquette-font-generator",
  "chicano-font-generator",
  "preppy-font-generator",
  "crazy-font-generator",
  "italic-text-generator",
  "tiny-text-generator",
];

// 新旧 slug 相同的共享页:该语言版本存在则路径不变无需处理,不存在才
// 重定向(回退英文页;Free Fire 无英文版,回退 es)。
const sameSlugSharedRedirects: { source: string; destination: string }[] = [
  { source: "/zh-cn/instagram-fonts", destination: "/zh/instagram-fonts/" },
  { source: "/zh-cn/tiktok-fonts", destination: "/tiktok-fonts/" },
  { source: "/zh-cn/discord-fonts", destination: "/discord-fonts/" },
  { source: "/zh-cn/whatsapp-fonts", destination: "/whatsapp-fonts/" },
  { source: "/zh-cn/pubg-name-generator", destination: "/pubg-name-generator/" },
  { source: "/zh-cn/roblox-name-generator", destination: "/roblox-name-generator/" },
  { source: "/es/pubg-name-generator", destination: "/pubg-name-generator/" },
  { source: "/es/roblox-name-generator", destination: "/roblox-name-generator/" },
  { source: "/pt-br/pubg-name-generator", destination: "/pubg-name-generator/" },
  { source: "/pt-br/discord-fonts", destination: "/discord-fonts/" },
  { source: "/id/instagram-fonts", destination: "/instagram-fonts/" },
  { source: "/id/tiktok-fonts", destination: "/tiktok-fonts/" },
  { source: "/id/discord-fonts", destination: "/discord-fonts/" },
  { source: "/id/whatsapp-fonts", destination: "/whatsapp-fonts/" },
  { source: "/id/pubg-name-generator", destination: "/pubg-name-generator/" },
  { source: "/id/roblox-name-generator", destination: "/roblox-name-generator/" },
  { source: "/id/free-fire-name-generator", destination: "/es/free-fire-name-generator/" },
];

function buildRedirects(): Redirect[] {
  const redirects: Redirect[] = [
    { source: "/zhinan", destination: "/zh/zhinan/", permanent: true },
    { source: "/zhinan/:path*", destination: "/zh/zhinan/:path*", permanent: true },
    ...zhOnlyPages.map((slug) => ({
      source: `/${slug}`,
      destination: `/zh/${slug}/`,
      permanent: true,
    })),
    // 旧站中文/印尼语根路径与法务页(es/pt-br 同路径无需处理)
    { source: "/zh-cn", destination: "/zh/", permanent: true },
    { source: "/zh-cn/about", destination: "/zh/about/", permanent: true },
    { source: "/zh-cn/contact", destination: "/zh/contact/", permanent: true },
    { source: "/zh-cn/privacy", destination: "/zh/privacy/", permanent: true },
    { source: "/zh-cn/terms", destination: "/zh/terms/", permanent: true },
    { source: "/id", destination: "/", permanent: true },
    { source: "/id/about", destination: "/about/", permanent: true },
    { source: "/id/contact", destination: "/contact/", permanent: true },
    { source: "/id/privacy", destination: "/privacy/", permanent: true },
    { source: "/id/terms", destination: "/terms/", permanent: true },
    ...migratedRegistryPages.flatMap((slug) =>
      [`/zh-cn/${slug}`, `/id/${slug}`].map((source) => ({
        source,
        destination: `/${slug}/`,
        permanent: true,
      })),
    ),
    ...migratedEnOnlyRedirects(),
    ...sameSlugSharedRedirects.map((row) => ({ ...row, permanent: true })),
  ];

  for (const [from, to] of legacyPathChanges) {
    // 根路径(英文)与印尼语(整站并入英文)一律跳英文目标。
    redirects.push({ source: from, destination: to, permanent: true });
    redirects.push({ source: `/id${from}`, destination: to, permanent: true });
    if (!multilangDests.has(to)) continue;
    redirects.push({ source: `/es${from}`, destination: `/es${to}`, permanent: true });
    redirects.push({ source: `/pt-br${from}`, destination: `/pt-br${to}`, permanent: true });
    redirects.push({ source: `/zh-cn${from}`, destination: `/zh${to}`, permanent: true });
  }

  // game-name-generator 没有 es/pt-br 版:旧站西/葡语游戏名页指向该语言
  // 的 free-fire 页(es/pt-br 市场的主力游戏页);zh-cn 版指向 zh 游戏名页。
  redirects.push({ source: "/es/gaming-name-generator", destination: "/es/free-fire-name-generator/", permanent: true });
  redirects.push({ source: "/pt-br/gaming-name-generator", destination: "/pt-br/free-fire-name-generator/", permanent: true });
  redirects.push({ source: "/zh-cn/gaming-name-generator", destination: "/zh/game-name-generator/", permanent: true });
  // free-fire 无 zh 版:旧 zh-cn 页指向 zh 游戏名页(伞页)。
  // EN 版已于 2026-11 补齐(en copy),不再重定向,直接服务英文 Free Fire 查询。
  redirects.push({ source: "/zh-cn/free-fire-name-generator", destination: "/zh/game-name-generator/", permanent: true });

  return redirects;
}

function migratedEnOnlyRedirects(): Redirect[] {
  // 仅英文的工具页:symbols/blank-space 四个语言都先跳英文页。
  const enOnlySlugs = ["symbols", "blank-space"];
  return enOnlySlugs.flatMap((slug) =>
    [`/es/${slug}`, `/pt-br/${slug}`, `/zh-cn/${slug}`, `/id/${slug}`].map((source) => ({
      source,
      destination: `/${slug}/`,
      permanent: true,
    })),
  );
}

// ── 展开 + 去重 + 写盘 ──

const raw = buildRedirects();

// 与 Next 一致:数组序优先,先出现者胜出;重复则告警。
const seen = new Map<string, string>();
let conflicts = 0;
const base: Redirect[] = [];
for (const r of raw) {
  const prev = seen.get(r.source);
  if (prev !== undefined) {
    if (prev !== r.destination) {
      conflicts += 1;
      console.error(`  ⚠ source 冲突(保留先者): ${r.source} → ${prev} 覆盖 ${r.destination}`);
    }
    continue;
  }
  seen.set(r.source, r.destination);
  base.push(r);
}

// 字面 source 生成无尾斜杠/有尾斜杠双变体;通配(:path*)补斜杠版变体——
// trailingSlash 规范化先于 redirects 执行,带尾斜杠的真实路径匹配不到
// 无斜杠通配(/zhinan/xxx/ 会 404),须有 /zhinan/:path*/ 才接得住。
const expanded: Redirect[] = [];
for (const r of base) {
  expanded.push(r);
  if (!r.source.includes(":")) {
    expanded.push({ ...r, source: `${r.source}/` });
  } else if (r.source.endsWith(":path*") && !r.destination.endsWith("/")) {
    expanded.push({ ...r, source: `${r.source}/`, destination: `${r.destination}/` });
  }
}

// GSC HTML 验证文件:平台对静态导出的 .html 只在「去扩展名 + 尾斜杠」路径
// 上服务(/google…fbd.html 本身 404),而 Google 验证器抓原始 .html 地址,
// 用 rewrite 在原地址内部转发,保持 200 无重定向。
const rewrites = [
  { source: "/google824e0769c16d7fbd.html", destination: "/google824e0769c16d7fbd/" },
];

const vercelJson = {
  $schema: "https://openapi.vercel.sh/vercel.json",
  trailingSlash: true,
  redirects: expanded,
  rewrites,
};

const outFile = join(dirname(fileURLToPath(import.meta.url)), "..", "vercel.json");
writeFileSync(outFile, `${JSON.stringify(vercelJson, null, 2)}\n`);
console.log(`✓ 写出 ${outFile}`);
console.log(`  原始规则 ${raw.length} 条,去重后字面规则 ${base.length} 条,含尾斜杠变体共 ${expanded.length} 条`);
if (conflicts > 0) {
  console.error(`  ${conflicts} 条 source 冲突,请检查`);
  process.exit(1);
}
