import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { getComboBySlug } from "@/lib/color-combos";
import { getComboBody } from "@/lib/seo-data";
import { getPalettes } from "@/lib/data";
import { generatePaletteSet } from "@/lib/palette-engine";
import { hexToHsl } from "@/lib/color";
import { breadcrumbJsonLd, faqJsonLd, howToJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PaletteCard } from "@/components/palette-card";
import { SwatchRow } from "@/components/swatch-row";
import { ColorFamilyLinks, StyleLinks, RelatedTools } from "@/components/related-links";
import { PageHeader } from "@/components/page-header";

type Props = PageProps<"/color-combo/[combo]">;

export const instant = false;

export function generateMetadata({ params }: Props): Promise<Metadata> {
  return Promise.resolve(params).then(({ combo }) => {
    const c = getComboBySlug(combo);
    if (!c) return {};
    const displayName = c.colorNames.join(" and ");
    const title = `${c.colorNames[0]} and ${c.colorNames[1]} Color Palette Combinations`;
    const description = `${c.description.slice(0, 120)} Browse ${c.colorNames[0].toLowerCase()} and ${c.colorNames[1].toLowerCase()} color palettes with hex codes, CSS values and design tips.`;
    const url = `${SITE_URL}/color-combo/${c.slug}`;
    const ogImage = `${SITE_URL}/opengraph-image`;

    return {
      title,
      description,
      alternates: { canonical: url },
      openGraph: {
        title,
        description,
        url,
        siteName: SITE_NAME,
        type: "article",
        tags: c.tags.concat([displayName, "color combo", "color palette"]),
        images: [
          {
            url: ogImage,
            width: 1200,
            height: 630,
            alt: `${c.colorNames[0]} and ${c.colorNames[1]} color palette combinations`,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [ogImage],
      },
    };
  });
}

export default async function ColorComboPage(props: Props) {
  const { combo } = await props.params;
  const c = getComboBySlug(combo);
  if (!c) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Suspense fallback={<div className="h-8 w-72 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />}>
        <ColorComboContent combo={c} />
      </Suspense>
    </div>
  );
}

async function ColorComboContent({ combo: c }: { combo: NonNullable<ReturnType<typeof getComboBySlug>> }) {
  const displayName = `${c.colorNames[0]} and ${c.colorNames[1]}`;
  const body = getComboBody(c.slug);

  const { palettes: dbPalettes } = await getPalettes({
    family: c.colorNames[0].toLowerCase(),
    pageSize: 48,
  });

  const matchingPalettes = dbPalettes.filter((p) => {
    const colorBuckets = p.tags.map((t) => t.slug.toLowerCase());
    const nameLower = c.colorNames.map((n) => n.toLowerCase());
    return nameLower.some(
      (n) =>
        colorBuckets.some((b) => b.includes(n)) ||
        p.name.toLowerCase().includes(n),
    );
  });

  const palettes = matchingPalettes.slice(0, 12);

  let generatedPalettes: string[][] = [];
  if (palettes.length < 12) {
    const firstHsl = hexToHsl(c.colors[0]);
    const secondHsl = hexToHsl(c.colors[1]);
    const avgHue = firstHsl && secondHsl ? (firstHsl.h + secondHsl.h) / 2 : 200;
    generatedPalettes = generatePaletteSet("modern", 12 - palettes.length, avgHue);
  }

  const faqs = [
    {
      q: `What colors go well with ${c.colorNames[0].toLowerCase()} and ${c.colorNames[1].toLowerCase()}?`,
      a: `${c.description} Common companions include neutral tones like white, cream and charcoal, plus one accent that bridges the two primary colors.`,
    },
    {
      q: `How do I use ${c.colorNames[0].toLowerCase()} and ${c.colorNames[1].toLowerCase()} in web design?`,
      a: `Use ${c.colorNames[0].toLowerCase()} as your primary action color and ${c.colorNames[1].toLowerCase()} as the supporting accent, or vice versa. Keep backgrounds neutral (white, off-white or dark charcoal) to let the combination breathe.`,
    },
    {
      q: `What is the hex code for ${c.colorNames[0].toLowerCase()} and ${c.colorNames[1].toLowerCase()}?`,
      a: `On Color Palettes we use ${c.colors[0]} for ${c.colorNames[0]} and ${c.colors[1]} for ${c.colorNames[1]}. These hex values provide strong contrast and visual harmony.`,
    },
  ];

  const howToSteps = [
    `Choose which color — ${c.colorNames[0]} or ${c.colorNames[1]} — will be your dominant primary based on the mood you want to set.`,
    `Set the other color as your accent for CTAs, links and highlights, keeping its usage to 10-20% of the visual space.`,
    `Pick a neutral background — white (#FFFFFF), off-white (#F8FAFC) or charcoal (#1E293B) — that lets both colors shine without competition.`,
    `Add supporting neutrals like light gray for borders, muted tones for secondary text and one additional accent if needed for data visualization.`,
    `Test contrast ratios: ensure text using either color meets WCAG AA (4.5:1 for body text) against your chosen background.`,
  ];

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Color Combos", href: "/palettes" },
          { name: displayName, href: `/color-combo/${c.slug}` },
        ]}
      />

      <PageHeader
        eyebrow="Color combo"
        title={`${c.colorNames[0]} and ${c.colorNames[1]} Color Palettes`}
        description={c.description}
      >
        <div className="mt-5 flex gap-3">
          <div
            className="flex h-14 w-28 items-center justify-center rounded-xl border border-[var(--border)]"
            style={{ backgroundColor: `#${c.colors[0]}` }}
          >
            <span className="font-mono text-xs font-bold text-white">#{c.colors[0]}</span>
          </div>
          <div
            className="flex h-14 w-28 items-center justify-center rounded-xl border border-[var(--border)]"
            style={{ backgroundColor: `#${c.colors[1]}` }}
          >
            <span className="font-mono text-xs font-bold" style={{ color: parseInt(c.colors[1], 16) > 0xffffff / 2 ? "#111827" : "#ffffff" }}>
              #{c.colors[1]}
            </span>
          </div>
        </div>
      </PageHeader>

      <div className="space-y-12">
        <section aria-labelledby="why-work-heading">
          <h2 id="why-work-heading" className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
            Why {c.colorNames[0]} and {c.colorNames[1]} Work Together
          </h2>
          <div className="prose-body max-w-3xl">
            <p>{body[0]}</p>
            <p>{body[1]}</p>
          </div>
        </section>

        <section aria-labelledby="how-to-use-heading">
          <h2 id="how-to-use-heading" className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            How to Use {c.colorNames[0]} and {c.colorNames[1]} in Design
          </h2>
          <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            <p>{body[2]}</p>
            <p>{body[3]}</p>
          </div>
        </section>

        <section aria-labelledby="popular-palettes-heading">
          <h2 id="popular-palettes-heading" className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Popular {c.colorNames[0]} and {c.colorNames[1]} Palettes
          </h2>
          {palettes.length > 0 && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {palettes.map((palette) => (
                <PaletteCard key={palette.id} palette={palette} />
              ))}
            </div>
          )}
          {generatedPalettes.length > 0 && (
            <div className="mt-6">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                Generated {c.colorNames[0]} and {c.colorNames[1]} combinations
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {generatedPalettes.map((cols, i) => (
                  <SwatchRow key={i} colors={cols} />
                ))}
              </div>
            </div>
          )}
          {palettes.length === 0 && generatedPalettes.length === 0 && (
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              No palettes found yet for this combination. Be the first to create one!
            </p>
          )}
        </section>

        <section aria-labelledby="tips-heading">
          <h2 id="tips-heading" className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Tips for Using This Combination
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 max-w-3xl">
            <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
              <p className="font-medium text-zinc-900 dark:text-zinc-100">Balance the ratio</p>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                Use a 60-30-10 split — {c.colorNames[0].toLowerCase()} as your dominant, {c.colorNames[1].toLowerCase()} as secondary and one neutral for breathing room.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
              <p className="font-medium text-zinc-900 dark:text-zinc-100">Consider light and dark modes</p>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                On dark backgrounds, desaturate your {c.colorNames[0].toLowerCase()} slightly. On light backgrounds, use the full-strength version for accents and CTAs.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
              <p className="font-medium text-zinc-900 dark:text-zinc-100">Add neutral depth</p>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                Introduce charcoal for body text, light gray for borders and one near-white shade for page backgrounds to create a complete design system.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
              <p className="font-medium text-zinc-900 dark:text-zinc-100">Test accessibility</p>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                Ensure both colors meet WCAG contrast requirements against your backgrounds. Use color contrast checkers and never rely on color alone to convey meaning.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="links-heading">
          <h2 id="links-heading" className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Explore Individual Colors
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link
              href={`/color/${c.colorNames[0].toLowerCase()}`}
              className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-700 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              {c.colorNames[0]} Color Palettes
            </Link>
            <Link
              href={`/color/${c.colorNames[1].toLowerCase()}`}
              className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-700 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              {c.colorNames[1]} Color Palettes
            </Link>
            <Link
              href="/palettes"
              className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-700 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              All Color Palettes
            </Link>
          </div>
        </section>

        <section aria-labelledby="faq-heading" className="mt-10">
          <h2 id="faq-heading" className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {c.colorNames[0]} and {c.colorNames[1]} Color FAQs
          </h2>
          <div className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
            {faqs.map((f) => (
              <div key={f.q} className="p-4">
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{f.q}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{f.a}</p>
              </div>
            ))}
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
          />
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              breadcrumbJsonLd([
                { name: "Color Combos", href: "/palettes" },
                { name: displayName, href: `/color-combo/${c.slug}` },
              ]),
            ),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              howToJsonLd({
                name: `How to combine ${c.colorNames[0].toLowerCase()} and ${c.colorNames[1].toLowerCase()}`,
                description: `Step-by-step guide for combining ${c.colorNames[0].toLowerCase()} and ${c.colorNames[1].toLowerCase()} in web design, branding and UI projects.`,
                steps: howToSteps,
                url: `/color-combo/${c.slug}`,
              }),
            ),
          }}
        />
      </div>

      <ColorFamilyLinks />
      <StyleLinks />
      <RelatedTools />
    </>
  );
}
