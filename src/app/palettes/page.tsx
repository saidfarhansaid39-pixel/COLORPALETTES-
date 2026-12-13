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
    title: "Browse Color Palettes – Color Palettes by Color, Style & Theme",
    description:
      "Browse 530,000+ curated color palettes with hex, RGB and CSS codes. Explore palettes by color family, design style or tag – pastel, dark, neon, minimal, vintage and more.",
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
        <section className="prose-body mt-8 max-w-3xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          {PALETTES_INDEX_SEO.body.map((paragraph, i) => (
            <p key={i} className={i === 0 ? "mt-0" : undefined}>{paragraph}</p>
          ))}
        </section>

        <section aria-labelledby="families-heading" className="mt-12">
          <div className="mb-5">
            <p className="section-label mb-2">By color family</p>
            <h2 id="families-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
              Browse by color family
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {COLOR_FAMILIES.map((f) => (
              <Link key={f.key} href={`/palettes/${f.key}`} className="card card-hover group flex items-center gap-3 p-3">
                <span className="h-10 w-10 shrink-0 rounded-xl border border-black/10 shadow-sm transition-transform group-hover:scale-105" style={{ background: `#${f.representative}` }} />
                <span className="text-sm font-semibold text-[var(--foreground)]">{f.label}</span>
              </Link>
            ))}
          </div>
        </section>

        <section aria-labelledby="styles-heading" className="mt-12">
          <div className="mb-5">
            <p className="section-label mb-2">By style</p>
            <h2 id="styles-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
              Browse by style
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {Object.entries(STYLE_CONTENT).map(([slug, s]) => (
              <Link key={slug} href={`/palettes/${slug}`} className="chip border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium shadow-sm hover:border-[var(--primary)] hover:text-[var(--primary)]">
                {s.title}
              </Link>
            ))}
          </div>
        </section>

        <Suspense fallback={null}>
          <ThemeSection />
        </Suspense>

        <section aria-labelledby="browse-heading" className="mt-14">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[linear-gradient(135deg,var(--surface),var(--primary-soft))] px-5 py-5 sm:px-6">
            <div>
              <p className="section-label mb-2">Explore the collection</p>
              <h2 id="browse-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
                All palettes
              </h2>
              <p className="mt-2 text-sm text-[var(--muted)]">Fresh, popular, and timeless palettes — ready to copy, save, and use.</p>
            </div>
          </div>
          <Suspense fallback={null}>
            <PaletteFeed searchParams={searchParams} basePath="/palettes" />
          </Suspense>
        </section>

        <section aria-labelledby="faq-heading" className="mt-14">
          <div className="max-w-3xl">
            <p className="section-label mb-2">FAQ</p>
            <h2 id="faq-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
              Frequently asked questions
            </h2>
          </div>
          <div className="mt-6 grid gap-3 lg:grid-cols-2">
            {PALETTES_INDEX_SEO.faqs.map((faq, i) => (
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
          __html: JSON.stringify(breadcrumbJsonLd([{ name: "Palettes", href: "/palettes" }])),
        }}
      />
      <JsonLd data={faqJsonLd(PALETTES_INDEX_SEO.faqs)} />
      <RelatedTools />
    </div>
  );
}

async function ThemeSection() {
  const slugs = await getAllTagSlugs();
  const top = slugs.slice(0, 30);
  if (top.length === 0) return null;

  return (
    <section aria-labelledby="themes-heading" className="mt-12">
      <div className="mb-5">
        <p className="section-label mb-2">By theme</p>
        <h2 id="themes-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
          Browse by theme
        </h2>
      </div>
      <div className="flex flex-wrap gap-2.5">
        {top.map((slug) => (
          <Link key={slug} href={`/palettes/${slug}`} className="chip bg-[var(--surface)] px-4 py-2 text-sm shadow-sm hover:border-[var(--primary)] hover:text-[var(--primary)]">
            {slug.replace(/-/g, " ")}
          </Link>
        ))}
      </div>
    </section>
  );
}
