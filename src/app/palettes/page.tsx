import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getAllTagSlugs } from "@/lib/data";
import { COLOR_FAMILIES } from "@/lib/named-colors";
import { STYLE_CONTENT, PALETTES_INDEX_SEO } from "@/lib/seo-data";
import { breadcrumbJsonLd, faqJsonLd, JsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PaletteFeed } from "@/components/palette-feed";
import { RelatedTools } from "@/components/related-links";
import { PageHeader } from "@/components/page-header";

type Props = PageProps<"/palettes">;

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const sp = await searchParams;
  const page = Number(sp.page) || 1;
  const hasFilters =
    (typeof sp.sort === "string" && sp.sort !== "new") ||
    typeof sp.period === "string" ||
    (typeof sp.color === "string" && sp.color.length > 0) ||
    (typeof sp.count === "string" && sp.count.length > 0) ||
    (typeof sp.layout === "string" && sp.layout.length > 0);
  const noindex = page > 1 || hasFilters;

  return {
    title: "Browse Color Palettes — Color Palettes by Color, Style & Theme",
    description:
      "Browse 530,000+ curated color palettes with hex, RGB and CSS codes. Explore palettes by color family, design style or tag — pastel, dark, neon, minimal, vintage and more.",
    alternates: { canonical: "/palettes" },
    robots: noindex
      ? { index: false, follow: true }
      : { index: true, follow: true },
  };
}

export default async function PalettesPage({ searchParams }: Props) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ name: "Palettes", href: "/palettes" }]} />
      <PageHeader
        eyebrow="The library"
        title="Browse Color Palettes"
        description="All color palettes in one place — browse by color family, design style or theme, then copy the hex codes, download as PNG or SVG, or publish your own."
      />

      <article>
        <section className="prose-body max-w-3xl">
          {PALETTES_INDEX_SEO.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </section>

        <section aria-labelledby="families-heading" className="mt-10">
          <h2 id="families-heading" className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
            Browse by color family
          </h2>
          <div className="flex flex-wrap gap-2">
            {COLOR_FAMILIES.map((f) => (
              <Link key={f.key} href={`/palettes/${f.key}`} className="chip">
                <span className="h-3 w-3 rounded-full" style={{ background: `#${f.representative}` }} />
                {f.label}
              </Link>
            ))}
          </div>
        </section>

        <section aria-labelledby="styles-heading" className="mt-10">
          <h2 id="styles-heading" className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
            Browse by style
          </h2>
          <div className="flex flex-wrap gap-2">
            {Object.entries(STYLE_CONTENT).map(([slug, s]) => (
              <Link key={slug} href={`/palettes/${slug}`} className="chip">
                {s.title}
              </Link>
            ))}
          </div>
        </section>

        <Suspense fallback={null}>
          <ThemeSection />
        </Suspense>

        <section aria-labelledby="browse-heading" className="mt-12">
          <h2 id="browse-heading" className="mb-5 text-2xl font-bold tracking-tight text-[var(--foreground)]">
            All palettes
          </h2>
          <Suspense fallback={null}>
            <PaletteFeed searchParams={searchParams} basePath="/palettes" />
          </Suspense>
        </section>

        <section aria-labelledby="faq-heading" className="mt-12">
          <h2 id="faq-heading" className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
            Frequently asked questions
          </h2>
          <div className="card divide-y divide-[var(--border)] overflow-hidden">
            {PALETTES_INDEX_SEO.faqs.map((faq, i) => (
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
          __html: JSON.stringify(breadcrumbJsonLd([{ name: "Palettes", href: "/palettes" }])),
        }}
      />
      <JsonLd data={faqJsonLd(PALETTES_INDEX_SEO.faqs)} />
      <RelatedTools />
    </div>
  );
}

async function ThemeSection() {
  const tagSlugs = await getAllTagSlugs();

  return (
      <section aria-labelledby="tags-heading" className="mt-10">
        <h2 id="tags-heading" className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
          Browse by theme
        </h2>
      <div className="flex flex-wrap gap-2">
        {tagSlugs.map((slug) => (
          <Link key={slug} href={`/palettes/${slug}`} className="chip capitalize">
            {slug}
          </Link>
        ))}
      </div>
    </section>
  );
}
