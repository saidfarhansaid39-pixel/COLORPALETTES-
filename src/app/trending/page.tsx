import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getTrendingColors, getPalettes } from "@/lib/data";
import { hexToRgb, textContrast } from "@/lib/color";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { PaletteGrid } from "@/components/palette-grid";
import { PaletteGridSkeleton } from "@/components/skeleton";
import {
  breadcrumbJsonLd,
  collectionPageJsonLd,
  faqJsonLd,
  JsonLd,
} from "@/lib/seo";
import { TRENDING_SEO } from "@/lib/seo-data";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { StyleLinks } from "@/components/related-links";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: `Trending Colors & Palettes`,
  description:
    "Discover the most liked trending colors and popular color palettes right now on Color Palettes.",
  alternates: { canonical: `${SITE_URL}/trending` },
  openGraph: {
    title: `Trending Colors & Palettes`,
    description:
      "Discover the most liked trending colors and popular color palettes right now on Color Palettes.",
    url: `${SITE_URL}/trending`,
    siteName: SITE_NAME,
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: `Trending Colors & Palettes`,
    description:
      "Discover the most liked trending colors and popular color palettes right now on Color Palettes.",
  },
};

export default function TrendingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <JsonLd
        data={breadcrumbJsonLd([{ name: "Trending", href: "/trending" }])}
      />
      <JsonLd
        data={collectionPageJsonLd({
          name: "Trending Colors & Palettes",
          description:
            "The most liked trending colors and popular color palettes right now on Color Palettes.",
          url: "/trending",
          items: [],
        })}
      />
      <JsonLd data={faqJsonLd(TRENDING_SEO.faqs)} />

      <Breadcrumbs items={[{ name: "Trending", href: "/trending" }]} />

      <article>
        <PageHeader
          eyebrow="Trending now"
          title="Trending Colors"
          description="The most-liked hex colors across all palettes this season — updated as the community likes new palettes."
        />

        <Suspense
          fallback={
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="h-32 animate-pulse rounded-xl bg-[var(--surface-soft)]" />
              ))}
            </div>
          }
        >
          <TrendingColors />
        </Suspense>

        <section className="prose-body mt-14 max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
            How trending colors are determined
          </h2>
          {TRENDING_SEO.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </section>

        <section className="mt-12 max-w-3xl">
          <h2 className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
            Frequently asked questions
          </h2>
          <div className="card divide-y divide-[var(--border)] overflow-hidden">
            {TRENDING_SEO.faqs.map((faq, i) => (
              <details key={i} className="group p-5">
                <summary className="cursor-pointer font-semibold text-[var(--foreground)]">
                  {faq.q}
                </summary>
                <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      </article>

      <Suspense
        fallback={
          <>
            <div className="mb-4 mt-12 h-7 w-56 animate-pulse rounded bg-[var(--surface-soft)]" />
            <PaletteGridSkeleton />
          </>
        }
      >
        <PopularPalettes />
      </Suspense>

      <StyleLinks />
    </div>
  );
}

async function TrendingColors() {
  const colors = await getTrendingColors();

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
      {colors.map(({ hex, count, likes }) => {
        const rgb = hexToRgb(hex);
        return (
          <Link
            key={hex}
            href={`/color/hex/${hex}`}
            className="group overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[var(--card-shadow-hover)]"
          >
            <div
              className="flex h-32 items-end justify-between p-3"
              style={{ background: `#${hex}` }}
            >
              <span
                className="text-sm font-bold"
                style={{ color: textContrast(hex) }}
              >
                #{hex}
              </span>
              <span
                className="text-xs font-semibold"
                style={{ color: textContrast(hex) }}
              >
                {likes} ♥
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-[var(--border)] px-3 py-2.5 text-xs text-[var(--muted)]">
              <span>
                {rgb ? `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` : ""}
              </span>
              <span>{count} palettes</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

async function PopularPalettes() {
  const { palettes } = await getPalettes({ sort: "popular", pageSize: 12 });

  return (
    <section className="mt-14">
      <h2 className="mb-5 text-2xl font-bold tracking-tight text-[var(--foreground)]">
        Most popular palettes
      </h2>
      <PaletteGrid palettes={palettes} />
    </section>
  );
}
