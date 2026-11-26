import type { Metadata } from "next";
import { FancyTextEditor } from "@/components/fancy-text-editor";
import { Breadcrumbs, Faq, JsonLd, RelatedTools, Steps, faqJsonLd } from "@/components/sections";
import { fancyTextEditorEn } from "@/lib/content/tools-en";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, howToJsonLd, workMeta } from "@/lib/schema";
import { getSiteUrl } from "@/lib/site";

// 混排编辑器工具页,首版仅英文(无 hreflang 兄弟)。与 symbols/blank-space
// 同批的自定义工具页:生成器做"整段统一变换",本页做"分段混排"。
export const metadata: Metadata = pageMetadata("en", "/fancy-text-editor/", fancyTextEditorEn.meta, ["en"]);

const siteUrl = getSiteUrl();

const webAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: fancyTextEditorEn.h1,
  url: `${siteUrl}/fancy-text-editor/`,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  description: fancyTextEditorEn.meta.description,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  ...workMeta(),
};

export default function FancyTextEditorPage() {
  const c = fancyTextEditorEn;
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <JsonLd data={webAppJsonLd} />
      <JsonLd data={faqJsonLd(c.faq)} />
      <JsonLd data={howToJsonLd(c.h1, c.steps)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: c.h1, path: "/fancy-text-editor/" },
        ])}
      />

      <div className="mb-6">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: c.h1, href: "/fancy-text-editor/" },
          ]}
        />
      </div>

      <header>
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">{c.h1}</h1>
        <p className="mt-3 leading-relaxed text-ink-soft">{c.intro}</p>
      </header>

      <div className="mt-8">
        <FancyTextEditor />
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

      <RelatedTools
        id="related-tools"
        heading="Related tools"
        links={c.related}
      />
    </div>
  );
}
