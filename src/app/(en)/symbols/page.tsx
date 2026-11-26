import type { Metadata } from "next";
import { SymbolsTool } from "@/components/symbols-tool";
import { Breadcrumbs, Faq, JsonLd, RelatedTools, Steps, faqJsonLd } from "@/components/sections";
import { symbolsEn } from "@/lib/content/tools-en";
import { symbolCategories, symbolCombos, symbols } from "@/lib/symbols-data";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, howToJsonLd, workMeta } from "@/lib/schema";
import { guidesForPage, guidePath } from "@/lib/guides";
import { getSiteUrl } from "@/lib/site";

// 从旧站迁移的工具页,首版仅英文(无 hreflang 兄弟)。
export const metadata: Metadata = pageMetadata("en", "/symbols/", symbolsEn.meta, ["en"]);

const siteUrl = getSiteUrl();

const webAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: symbolsEn.h1,
  url: `${siteUrl}/symbols/`,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  description: symbolsEn.meta.description,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  ...workMeta(),
};

const SAMPLE_COUNT = 4;

export default function SymbolsPage() {
  const c = symbolsEn;
  const categoryNotes = c.categoryNotes ?? {};
  const comboGroups = c.comboGroups ?? [];
  // 每类取前几个条目做服务端静态样例;完整浏览仍在客户端工具里。
  const samples = new Map(
    symbolCategories.map((category) => [
      category.id,
      symbols.filter((entry) => entry.category === category.id).slice(0, SAMPLE_COUNT),
    ]),
  );
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <JsonLd data={webAppJsonLd} />
      <JsonLd data={faqJsonLd(c.faq)} />
      <JsonLd data={howToJsonLd(c.h1, c.steps)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: c.h1, path: "/symbols/" },
        ])}
      />

      <div className="mb-6">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: c.h1, href: "/symbols/" },
          ]}
        />
      </div>

      <header>
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">{c.h1}</h1>
        <p className="mt-3 leading-relaxed text-ink-soft">{c.intro}</p>
        <p className="mt-2 text-sm text-ink-soft">
          {symbols.length} symbols across {symbolCategories.length} categories.
        </p>
      </header>

      <div className="mt-8">
        <SymbolsTool />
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

      <section className="mt-12" aria-labelledby="categories-heading">
        <h2 id="categories-heading" className="text-xl font-black">{c.categoriesHeading}</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{c.categoriesIntro}</p>
        <div className="mt-6 space-y-6">
          {symbolCategories.map((category) => (
            <div key={category.id} id={category.id} className="scroll-mt-20">
              <h3 className="text-base font-black">
                {category.name} symbols
                <a
                  href={`#${category.id}`}
                  className="ml-2 text-sm font-bold text-ink-soft hover:underline"
                >
                  open in tool →
                </a>
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                {categoryNotes[category.id]}
              </p>
              <ul className="mt-2 flex flex-wrap gap-2 text-sm">
                {(samples.get(category.id) ?? []).map((entry) => (
                  <li
                    key={entry.id}
                    className="rounded-lg border-2 border-ink/30 px-2.5 py-1"
                    title={entry.label}
                  >
                    <span aria-hidden="true" className="font-bold">{entry.symbol}</span>{" "}
                    <span className="text-ink-soft">{entry.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="combos-heading">
        <h2 id="combos-heading" className="text-xl font-black">{c.combosHeading}</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{c.combosIntro}</p>
        <div className="mt-6 space-y-6">
          {comboGroups.map((group) => (
            <div key={group.label}>
              <h3 className="text-base font-black">{group.label}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{group.note}</p>
              <ul className="mt-2 flex flex-wrap gap-2 text-sm">
                {group.ids.map((id) => {
                  const combo = symbolCombos.find((item) => item.id === id);
                  if (!combo) return null;
                  return (
                    <li
                      key={combo.id}
                      className="rounded-lg border-2 border-ink/30 px-2.5 py-1"
                      title={combo.label}
                    >
                      <span aria-hidden="true">{combo.text}</span>{" "}
                      <span className="text-ink-soft">{combo.label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <RelatedTools links={c.related} heading="Related tools" />
      {guidesForPage("en", "symbols").length > 0 ? (
        <RelatedTools
          heading="Related guides"
          links={guidesForPage("en", "symbols").map((guide) => ({
            href: guidePath("en", guide.slug),
            title: guide.navName,
            description: guide.description,
          }))}
        />
      ) : null}

      <section className="mt-12" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-xl font-black">{c.faqHeading}</h2>
        <Faq items={c.faq} />
      </section>
    </div>
  );
}
