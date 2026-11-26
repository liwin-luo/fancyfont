import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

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
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
