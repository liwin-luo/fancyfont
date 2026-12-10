import type { MetadataRoute } from "next";
import { ACTIVE_LOCALES } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/site";

// 按语言拆分的子 sitemap(public/sitemap-*.xml,由 scripts/gen-locale-sitemaps.ts
// 在 build 时生成),供 GSC 按语言分组追踪收录;主 sitemap.xml 仍是 canonical 入口。
const LOCALE_SUFFIX: Record<string, string> = {
  en: "en",
  "zh-cn": "zh",
  es: "es",
  "pt-br": "pt-br",
  de: "de",
};

// output: "export" 要求 route handler 显式声明静态。
export const dynamic = "force-static";

// 显式允许主流 AI 爬虫(它们会继承 *,但写明白更稳),
// 搜索引擎走默认规则,全站允许抓取。
const aiAgents = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Amazonbot",
  "Bytespider",
  "meta-externalagent",
  "cohere-ai",
  "YouBot",
  "Diffbot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiAgents, allow: "/" },
    ],
    sitemap: [
      `${getSiteUrl()}/sitemap.xml`,
      ...ACTIVE_LOCALES.map((l) => `${getSiteUrl()}/sitemap-${LOCALE_SUFFIX[l]}.xml`),
    ],
  };
}
