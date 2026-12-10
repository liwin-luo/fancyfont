import type { Metadata } from "next";
import { FancyTextTool } from "@/components/fancy-text-tool";
import { Breadcrumbs, Faq, JsonLd, RelatedTools, Steps, faqJsonLd } from "@/components/sections";
import { fontChangerEn } from "@/lib/content/tools-en";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, howToJsonLd, workMeta } from "@/lib/schema";
import { getSiteUrl } from "@/lib/site";

// 换字器工具页(growth-engine 2026-12-10 轮 A1),首版仅英文。
// 与首页的差异在意图框架:首页是"花体生成器",本页是"换个字体粘贴出去"。
export const metadata: Metadata = pageMetadata("en", "/font-changer/", fontChangerEn.meta, ["en"]);

const siteUrl = getSiteUrl();

const webAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: fontChangerEn.h1,
  url: `${siteUrl}/font-changer/`,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  description: fontChangerEn.meta.description,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  ...workMeta(),
};

export default function FontChangerPage() {
  const c = fontChangerEn;
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <JsonLd data={webAppJsonLd} />
      <JsonLd data={faqJsonLd(c.faq)} />
      <JsonLd data={howToJsonLd(c.h1, c.steps)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: c.h1, path: "/font-changer/" },
        ])}
      />

      <div className="mb-6">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: c.h1, href: "/font-changer/" },
          ]}
        />
      </div>

      <header>
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">{c.h1}</h1>
        <p className="mt-3 leading-relaxed text-ink-soft">{c.intro}</p>
      </header>

      <div className="mt-8">
        <FancyTextTool locale="en" styleIds={[]} placeholder="Type or paste your text" />
      </div>

      <section className="mt-12" aria-labelledby="how-heading">
        <h2 id="how-heading" className="text-xl font-black">{c.stepsHeading}</h2>
        <Steps items={c.steps} />
      </section>

      <section className="mt-12" aria-labelledby="about-heading">
        <h2 id="about-heading" className="text-xl font-black">{c.aboutHeading}</h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed">
          {c.about.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-xl font-black">{c.faqHeading}</h2>
        <Faq items={c.faq} />
      </section>

      <RelatedTools id="related-tools" heading="Related tools" links={c.related} />
    </div>
  );
}
