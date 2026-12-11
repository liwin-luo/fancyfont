// sitemap 条目构建的唯一事实来源:主 sitemap(src/app/sitemap.ts)与按语言
// 拆分的子 sitemap(scripts/gen-locale-sitemaps.ts)都从这里取数据,避免两处
// 逻辑漂移。改动收录规则 → 只改这里。

import type { MetadataRoute } from "next";
import { guidePath, guidesFor } from "@/lib/guides";
import { ACTIVE_LOCALES, defaultLocale, hreflang, localePath, type Locale } from "@/lib/i18n";
import { platformPageLocales, platformPages } from "@/lib/platform-pages";
import { contentUpdated, getSiteUrl } from "@/lib/site";
import { stylePageLocales, stylePages } from "@/lib/style-pages";

function languagesFor(path: string, available: readonly Locale[]): Record<string, string> {
  const siteUrl = getSiteUrl();
  const languages: Record<string, string> = {};
  for (const l of available) {
    languages[hreflang[l]] = `${siteUrl}${localePath(l, path)}`;
  }
  const fallback = available.includes(defaultLocale) ? defaultLocale : available[0];
  languages["x-default"] = `${siteUrl}${localePath(fallback, path)}`;
  return languages;
}

export function sitemapLastModified(): Date {
  return new Date(`${contentUpdated}T00:00:00.000Z`);
}

export function buildSitemapEntries(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = sitemapLastModified();
  const entries: MetadataRoute.Sitemap = [];

  const push = (
    locale: Locale,
    path: string,
    available: readonly Locale[],
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: number,
    modified: Date = lastModified,
  ) => {
    entries.push({
      url: `${siteUrl}${localePath(locale, path)}`,
      lastModified: modified,
      changeFrequency,
      priority,
      alternates: { languages: languagesFor(path, available) },
    });
  };

  // 全语言通用页:首页 + 法务页
  const SHARED: { path: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }[] = [
    { path: "/", changeFrequency: "weekly", priority: 1 },
    { path: "/about/", changeFrequency: "monthly", priority: 0.5 },
    { path: "/contact/", changeFrequency: "yearly", priority: 0.3 },
    { path: "/privacy/", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms/", changeFrequency: "yearly", priority: 0.3 },
  ];
  for (const { path, changeFrequency, priority } of SHARED) {
    for (const locale of ACTIVE_LOCALES) push(locale, path, ACTIVE_LOCALES, changeFrequency, priority);
  }

  // 样式页:按页面可用语言;lastmod 优先页面真实日期,缺省全站 contentUpdated
  for (const page of stylePages) {
    const available = stylePageLocales(page);
    const modified = page.lastmod ? new Date(`${page.lastmod}T00:00:00.000Z`) : lastModified;
    for (const locale of available) {
      push(locale, `/${page.slug}/`, available, "monthly", 0.8, modified);
    }
  }

  // 平台页:按页面可用语言
  for (const page of platformPages) {
    const available = platformPageLocales(page);
    const modified = page.lastmod ? new Date(`${page.lastmod}T00:00:00.000Z`) : lastModified;
    for (const locale of available) {
      push(locale, `/${page.slug}/`, available, "monthly", 0.8, modified);
    }
  }

  // 中间层 hub 页:四语言全有
  for (const slug of ["styles", "platforms"] as const) {
    for (const locale of ACTIVE_LOCALES) push(locale, `/${slug}/`, ACTIVE_LOCALES, "weekly", 0.9);
  }

  // 迁移工具页(符号库/空白字符)+ 混排编辑器 + 换字器/星星符号词族页:首版仅英文,无 hreflang 兄弟
  const TOOL_LASTMOD: Record<string, string> = { "/font-changer/": "2026-12-10", "/star-symbols/": "2026-12-10" };
  for (const path of ["/symbols/", "/blank-space/", "/fancy-text-editor/", "/font-changer/", "/star-symbols/"]) {
    entries.push({
      url: `${siteUrl}${path}`,
      lastModified: TOOL_LASTMOD[path] ? new Date(`${TOOL_LASTMOD[path]}T00:00:00.000Z`) : lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  // 指南:每语言独立页面,无 hreflang 兄弟;lastmod 用逐篇 updated(缺省回退全站约定日期)
  for (const locale of ACTIVE_LOCALES) {
    for (const guide of guidesFor(locale)) {
      entries.push({
        url: `${siteUrl}${guidePath(locale, guide.slug)}`,
        lastModified: guide.updated ? new Date(`${guide.updated}T00:00:00.000Z`) : lastModified,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  return entries;
}
