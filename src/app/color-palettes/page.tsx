import type { Metadata } from "next";
import Link from "next/link";
import { INDUSTRY_SLUGS, industryContent, INDUSTRY_INDEX_SEO } from "@/lib/seo-data";
import { breadcrumbJsonLd, itemListJsonLd, collectionPageJsonLd, faqJsonLd, JsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { RelatedTools } from "@/components/related-links";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Industry Color Palettes — Curated Hex Codes by Industry",
  description:
    "Hand-crafted color palettes for websites, SaaS, ecommerce, restaurants, healthcare, finance, fashion, gaming and more. Get the exact hex codes and CSS values for your industry.",
  alternates: { canonical: "/color-palettes" },
};

export default function ColorPalettesIndexPage() {
  const industries = INDUSTRY_SLUGS.map((slug) => {
    const content = industryContent(slug);
    return { slug, title: content?.title ?? slug, tagline: content?.tagline ?? "" };
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ name: "Industry Color Palettes", href: "/color-palettes" }]} />

      <PageHeader
        eyebrow="By industry"
        title="Industry Color Palettes"
        description="Every industry has its own color language. These curated palettes pair the exact hex codes designers actually use for each sector — with roles for every color, accessibility notes and CSS-ready values."
      />

      <article>
        <section className="prose-body max-w-3xl">
          {INDUSTRY_INDEX_SEO.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </section>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => {
            const preview = industryContent(i.slug)?.roles.slice(0, 5) ?? [];
            return (
              <Link
                key={i.slug}
                href={`/color-palettes/${i.slug}`}
                className="card card-hover group overflow-hidden"
              >
                <div className="flex h-12">
                  {preview.map((r, idx) => (
                    <div key={idx} className="flex-1 transition-transform group-hover:scale-y-110" style={{ background: `#${r.hex}` }} />
                  ))}
                </div>
                <div className="p-5">
                  <p className="text-base font-bold text-[var(--foreground)]">{i.title} palettes</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{i.tagline}</p>
                </div>
              </Link>
            );
          })}
        </div>

        <section aria-labelledby="faq-heading" className="mt-14 max-w-3xl">
          <h2 id="faq-heading" className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
            Frequently asked questions
          </h2>
          <div className="card divide-y divide-[var(--border)] overflow-hidden">
            {INDUSTRY_INDEX_SEO.faqs.map((faq, i) => (
              <div key={i} className="px-5 py-4">
                <h3 className="font-semibold text-[var(--foreground)]">{faq.q}</h3>
                <p className="mt-1.5 text-base leading-relaxed text-[var(--muted)]">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            itemListJsonLd(
              industries.map((i) => ({
                name: `${i.title} color palettes`,
                url: `/color-palettes/${i.slug}`,
              })),
            ),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            collectionPageJsonLd({
              name: "Industry color palettes",
              description: `Curated hex color palettes for ${industries.length} industries`,
              url: "/color-palettes",
              items: industries.map((i) => ({
                name: `${i.title} color palettes`,
                url: `/color-palettes/${i.slug}`,
              })),
            }),
          ),
        }}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Industry Palettes", href: "/color-palettes" }])} />
      <JsonLd data={faqJsonLd(INDUSTRY_INDEX_SEO.faqs)} />

      <RelatedTools />
    </div>
  );
}
