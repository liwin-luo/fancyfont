// 生成 6 个 sitemap:主 /sitemap.xml 是 sitemapindex(只指向 5 个子文件,
// 每条 URL 全局只出现一次),子文件 public/sitemap-{en,zh,es,pt-br,de}.xml
// 按 URL 的语言前缀分组各自输出;hreflang alternate 集合保持完整(Google
// 要求注解集合完整,与 URL 落在哪个文件无关)。
//
// 用法:npx tsx scripts/gen-locale-sitemaps.ts(build 前跑,产物进 public/
// 由 next build 复制进 out/;改动收录规则 → 改 sitemap-entries.ts → 重跑)。
//
// /sitemap.xml 由本脚本生成(src/app/sitemap.ts 路由已删除,避免与 public/
// 文件抢路径);robots.ts 逐一列出全部 6 个文件。

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { MetadataRoute } from "next";
import { buildSitemapEntries, sitemapLastModified } from "@/lib/sitemap-entries";
import { ACTIVE_LOCALES, localePath, type Locale } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/site";

const SUFFIX: Record<Locale, string> = {
  en: "en",
  "zh-cn": "zh",
  es: "es",
  "pt-br": "pt-br",
  de: "de",
};

function xmlEscape(s: string): string {
  return s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function entryXml(entry: MetadataRoute.Sitemap[number]): string {
  const lines: string[] = ["<url>", `<loc>${xmlEscape(entry.url)}</loc>`];
  // hreflang 完整注解集合(Google 要求与 URL 所在文件无关地保持完整)
  const languages = entry.alternates?.languages;
  if (languages) {
    for (const [lang, href] of Object.entries(languages)) {
      if (typeof href === "string") {
        lines.push(`<xhtml:link rel="alternate" hreflang="${lang}" href="${xmlEscape(href)}" />`);
      }
    }
  }
  const modified = entry.lastModified instanceof Date ? entry.lastModified : new Date(entry.lastModified ?? Date.now());
  lines.push(`<lastmod>${modified.toISOString()}</lastmod>`);
  if (entry.changeFrequency) lines.push(`<changefreq>${entry.changeFrequency}</changefreq>`);
  if (entry.priority !== undefined) lines.push(`<priority>${entry.priority}</priority>`);
  lines.push("</url>");
  return lines.join("\n");
}

const siteUrl = getSiteUrl();
const lastModified = sitemapLastModified();
const entries = buildSitemapEntries();

// 按 URL 的语言前缀分组(en 无前缀)
const groups = new Map<Locale, typeof entries>();
for (const locale of ACTIVE_LOCALES) groups.set(locale, []);
for (const entry of entries) {
  const rest = entry.url.slice(siteUrl.length).replace(/^\//, "");
  const first = rest.split("/")[0];
  const locale = ACTIVE_LOCALES.find((l) => localePath(l, "/") === `/${first}/`) ?? "en";
  groups.get(locale)!.push(entry);
}

const outFile = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
mkdirSync(outFile, { recursive: true });

// 浏览器美化指令(搜索引擎忽略);样式表本体 public/sitemap.xsl。
const STYLESHEET = '<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>';

let total = 0;
for (const locale of ACTIVE_LOCALES) {
  const group = groups.get(locale)!;
  total += group.length;
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    STYLESHEET,
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...group.map(entryXml),
    "</urlset>",
    "",
  ].join("\n");
  const file = join(outFile, `sitemap-${SUFFIX[locale]}.xml`);
  writeFileSync(file, xml);
  console.log(`sitemap-${SUFFIX[locale]}.xml  ${group.length} URLs`);
}

// 主 sitemap.xml:sitemapindex,只指向 5 个子文件
const indexXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  STYLESHEET,
  '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...ACTIVE_LOCALES.map(
    (locale) => ["<sitemap>", `<loc>${xmlEscape(`${siteUrl}/sitemap-${SUFFIX[locale]}.xml`)}</loc>`, `<lastmod>${lastModified.toISOString()}</lastmod>`, "</sitemap>"].join("\n"),
  ),
  "</sitemapindex>",
  "",
].join("\n");
writeFileSync(join(outFile, "sitemap.xml"), indexXml);
console.log(`sitemap.xml  index(${ACTIVE_LOCALES.length} 个子文件)`);
console.log(`合计 ${total} URLs(全部在子文件中)`);
if (total !== entries.length) {
  console.error(`!! 分组丢失:${entries.length - total} 条未归入任何语言`);
  process.exit(1);
}
