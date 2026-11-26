// 共享 schema.org 结构:发布者身份与内容时间戳(who/when),再按页面类型
// 组合出 WebSite / WebApplication / FAQPage / BreadcrumbList / Article。
// 每页可见内容与 JSON-LD 保持一致——只标注页面上真实存在的东西。

import { guideBase } from "./guides";
import type { Locale } from "./i18n";
import { contactEmail, contentPublished, contentUpdated, getSiteUrl, siteName } from "./site";

/** 全站唯一的发布者实体 ID:Organization 定义在 About 页,其余页面用 @id 引用它。 */
export function organizationId(): string {
  return `${getSiteUrl()}/#organization`;
}

/** 指南 hub(CollectionPage)的实体 ID:每篇指南 Article 的 isPartOf 都指向它。 */
export function guideHubId(locale: Locale): string {
  return `${getSiteUrl()}${guideBase(locale)}/#guide-hub`;
}

/** 指南 Article 的实体 ID:hub 的 hasPart 反向引用。 */
export function articleId(locale: Locale, slug: string): string {
  return `${getSiteUrl()}${guideBase(locale)}/${slug}/#article`;
}

export function workMeta(): {
  author: { "@type": "Organization"; "@id": string; name: string; url: string; email: string };
  publisher: { "@id": string };
  datePublished: string;
  dateModified: string;
} {
  return {
    // About 页是爬虫可以验证的发布者身份,schema 指向它而不是裸域名;
    // @id 让全站 author/publisher 指向同一个实体节点。
    author: {
      "@type": "Organization",
      "@id": organizationId(),
      name: siteName,
      url: `${getSiteUrl()}/about/`,
      email: contactEmail,
    },
    publisher: { "@id": organizationId() },
    datePublished: contentPublished,
    dateModified: contentUpdated,
  };
}

/** About 页的发布者实体:只用站内可验证的字段(name/url/email),不虚构人物。
 *  不填 sameAs——没有自有官方权威档案时留空优于乱填。 */
export function organizationJsonLd(): object {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId(),
    name: siteName,
    alternateName: "Fancy Font Generator",
    url: `${getSiteUrl()}/about/`,
    email: contactEmail,
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): object {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

/** 操作步骤页(样式/平台专页)的 HowTo:步骤与页面可见的步骤列表一致。 */
export function howToJsonLd(name: string, steps: string[]): object {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    step: steps.map((text, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      text,
    })),
  };
}
