import type { Metadata } from "next";
import { SymbolsTool } from "@/components/symbols-tool";
import { Breadcrumbs, Faq, JsonLd, RelatedTools, Steps, faqJsonLd } from "@/components/sections";
import { CopyChips } from "@/components/copy-chips";
import { starSymbolsEn } from "@/lib/content/tools-en";
import { symbolCombos, symbols } from "@/lib/symbols-data";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, howToJsonLd, workMeta } from "@/lib/schema";
import { getSiteUrl } from "@/lib/site";

// 星星符号词族页(growth-engine 2026-12-10 轮 A2),首版仅英文。
// 锚定 "star text / star symbols copy and paste" 族;工具默认过滤 stars 分类。
export const metadata: Metadata = pageMetadata("en", "/star-symbols/", starSymbolsEn.meta, ["en"]);

const siteUrl = getSiteUrl();

const starEntries = symbols.filter((entry) => entry.category === "stars");

const webAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: starSymbolsEn.h1,
  url: `${siteUrl}/star-symbols/`,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  description: starSymbolsEn.meta.description,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  ...workMeta(),
};

export default function StarSymbolsPage() {
  const c = starSymbolsEn;
  const comboGroups = c.comboGroups ?? [];
  const copyGroups = c.copyGroups ?? [];
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <JsonLd data={webAppJsonLd} />
      <JsonLd data={faqJsonLd(c.faq)} />
      <JsonLd data={howToJsonLd(c.h1, c.steps)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: c.h1, path: "/star-symbols/" },
        ])}
      />

      <div className="mb-6">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: c.h1, href: "/star-symbols/" },
          ]}
        />
      </div>

      <header>
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">{c.h1}</h1>
        <p className="mt-3 leading-relaxed text-ink-soft">{c.intro}</p>
        <p className="mt-2 text-sm text-ink-soft">
          {starEntries.length} stars from the symbol library, ready to copy.
        </p>
      </header>

      <div className="mt-8">
        <SymbolsTool initialCategory="stars" />
      </div>

      {copyGroups.map((section) => (
        <section key={section.heading} className="mt-12" aria-label={section.heading}>
          <h2 className="text-xl font-black">{section.heading}</h2>
          {section.note ? <p className="mt-3 text-sm leading-relaxed text-ink-soft">{section.note}</p> : null}
          {section.groups.map((group) => (
            <div key={group.label ?? section.heading} className="mt-4">
              {group.label ? <h3 className="text-base font-black">{group.label}</h3> : null}
              <div className="mt-2">
                <CopyChips items={group.items} copiedLabel="Copied!" />
              </div>
            </div>
          ))}
        </section>
      ))}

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

      <section className="mt-12" aria-labelledby="stars-heading">
        <h2 id="stars-heading" className="text-xl font-black">{c.categoriesHeading}</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{c.categoriesIntro}</p>
        <ul className="mt-4 flex flex-wrap gap-2 text-sm">
          {starEntries.map((entry) => (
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

      <section className="mt-12" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-xl font-black">{c.faqHeading}</h2>
        <Faq items={c.faq} />
      </section>

      <RelatedTools id="related-tools" heading="Related tools" links={c.related} />
    </div>
  );
}
