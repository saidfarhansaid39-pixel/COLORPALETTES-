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
                <div className="flex h-14">
                  {preview.map((r, idx) => (
                    <div key={idx} className="relative flex-1 transition-all duration-300 group-hover:flex-[1.15]" style={{ background: `#${r.hex}` }} />
                  ))}
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-base font-bold tracking-tight text-[var(--foreground)]">{i.title} palettes</p>
                    <span className="mt-0.5 rounded-full border border-[var(--border)] bg-[var(--surface-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--muted)]">
                      {preview.length} colors
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{i.tagline}</p>
                  <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-[var(--primary)]">
                    <span>Explore palettes</span>
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <section aria-labelledby="faq-heading" className="mt-14">
          <div className="max-w-3xl">
            <p className="section-label mb-2">FAQ</p>
            <h2 id="faq-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
              Frequently asked questions
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              Quick answers about choosing industry color palettes and using them in real designs.
            </p>
          </div>
          <div className="mt-6 grid gap-3 lg:grid-cols-2">
            {INDUSTRY_INDEX_SEO.faqs.map((faq, i) => (
              <details key={i} className="card group p-0 open:shadow-sm">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 text-base font-semibold text-[var(--foreground)]">
                  <span>{faq.q}</span>
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-soft)] text-xs text-[var(--muted)] transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="border-t border-[var(--border)] px-5 py-4">
                  <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-base">{faq.a}</p>
                </div>
              </details>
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
