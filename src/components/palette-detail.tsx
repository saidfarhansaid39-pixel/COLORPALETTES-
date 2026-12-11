import { Suspense } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { PaletteDTO } from "@/lib/data";
import { getSimilarPalettes } from "@/lib/data";
import { SITE_URL } from "@/lib/site";
import { cssExport, tailwindExport, scssExport, jsonExport, svgExport, embedExport } from "@/lib/export";
import { ColorDetail } from "@/components/color-detail";
import { LikePanel } from "@/components/like-panel";
import { DownloadMenu } from "@/components/download-menu";
import { CopyButton } from "@/components/copy-button";
import { ShareButtons } from "@/components/share-buttons";
import { ViewCounter } from "@/components/view-counter";
import { SaveToCollection } from "@/components/save-to-collection";
import { asDate } from "@/lib/dates";
import { PaletteGrid } from "@/components/palette-grid";
import { SimilarVariations } from "@/components/similar-variations";
import { PaletteQualityPanel } from "@/components/palette-quality-panel";

const PaletteVisualizer = dynamic(() => import("@/components/palette-visualizer").then(m => m.PaletteVisualizer), {
  loading: () => <div className="h-40 skeleton" />,
});

const ColorBlindnessPanel = dynamic(() => import("@/components/color-blindness-panel").then(m => m.ColorBlindnessPanel), {
  loading: () => <div className="h-48 skeleton" />,
});

const PaletteVariations = dynamic(() => import("@/components/palette-variations").then(m => m.PaletteVariations), {
  loading: () => <div className="h-64 skeleton" />,
});

const PaletteImageExport = dynamic(() => import("@/components/palette-image-export").then(m => m.PaletteImageExport), {
  loading: () => <div className="h-32 skeleton" />,
});

const PalettePdfExport = dynamic(() => import("@/components/palette-pdf-export").then(m => m.PalettePdfExport), {
  loading: () => <div className="h-20 skeleton" />,
});

const sectionHeading =
  "mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]";

export async function PaletteDetail({ palette }: { palette: PaletteDTO }) {
  const similar = await getSimilarPalettes(
    palette.id,
    palette.tags.map((t) => t.slug),
    palette.colors,
    8,
  );
  const pageUrl = `${SITE_URL}/palette/${palette.id}-${palette.slug}`;
  const hexText = palette.colors.map((c) => `#${c}`).join(", ");
  const css = cssExport(palette.name, palette.colors);
  const tw = tailwindExport(palette.name, palette.colors);
  const scss = scssExport(palette.name, palette.colors);
  const json = jsonExport(palette.name, palette.colors);
  const svg = svgExport(palette.name, palette.colors);
  const embed = embedExport(palette.name, palette.colors, SITE_URL);

  return (
    <article className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: `${palette.name} color palette`,
            description: `${palette.name} color palette with hex codes ${hexText}.`,
            url: pageUrl,
            image: `${SITE_URL}/palette/${palette.id}-${palette.slug}/opengraph-image`,
            genre: palette.tags.map((t) => t.name),
            keywords: [...palette.tags.map((t) => t.name), "color palette", "hex codes"]
              .join(", "),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
              {
                "@type": "ListItem",
                position: 2,
                name: "Palettes",
                item: `${SITE_URL}/palettes`,
              },
              { "@type": "ListItem", position: 3, name: palette.name, item: pageUrl },
            ],
          }),
        }}
      />
      <ViewCounter paletteId={palette.id} />

      <nav className="mb-6 flex items-center gap-1.5 text-sm text-[var(--faint)]">
        <Link href="/" className="transition-colors hover:text-[var(--foreground)]">
          Home
        </Link>
        <span aria-hidden>/</span>
        <span className="text-[var(--foreground)]">{palette.name}</span>
      </nav>

      <header className="mb-8 flex flex-wrap items-start justify-between gap-5">
        <div className="min-w-0">
          <h1 className="text-3xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {palette.name} Color Palette
          </h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[var(--muted)]">
            <span>{palette.colors.length} colors</span>
            <span aria-hidden className="text-[var(--border-strong)]">·</span>
            <span>{palette.viewsCount.toLocaleString()} views</span>
            <span aria-hidden className="text-[var(--border-strong)]">·</span>
            <span>added {asDate(palette.createdAt).toLocaleDateString()}</span>
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {palette.tags.map((tag) => (
              <Link key={tag.slug} href={`/palettes/${tag.slug}`} className="chip">
                #{tag.slug}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Suspense
            fallback={<div className="h-9 w-24 skeleton" />}
          >
            <LikePanel paletteId={palette.id} count={palette.likesCount} />
          </Suspense>
          <SaveToCollection paletteId={palette.id} variant="detail" />
          <DownloadMenu name={palette.name} colors={palette.colors} variant="detail" />
        </div>
      </header>

      <div className="mb-10 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
          style={{ viewTransitionName: `swatch-${palette.id}` }}
        >
          {palette.colors.map((hex, i) => (
            <ColorDetail key={`${hex}-${i}`} hex={hex} />
          ))}
        </div>
        <div className="space-y-4">
          <PaletteQualityPanel colors={palette.colors} />
          <PaletteVisualizer colors={palette.colors} />
          <ColorBlindnessPanel colors={palette.colors} />
        </div>
      </div>

      <section className="mb-12">
        <h2 className={sectionHeading}>Export &amp; copy</h2>
        <div className="flex flex-wrap gap-2">
          <CopyButton text={hexText} label="Copy all hex codes" />
          <CopyButton text={css} label="Copy CSS variables" />
          <CopyButton text={tw} label="Copy Tailwind config" />
          <CopyButton text={scss} label="Copy SCSS variables" />
          <CopyButton text={json} label="Copy JSON" />
          <CopyButton text={svg} label="Copy SVG code" />
          <CopyButton text={embed} label="Copy embed code" />
        </div>
      </section>

      <section className="mb-12">
        <h2 className={sectionHeading}>Download palette</h2>
        <div className="space-y-3">
          <PaletteImageExport name={palette.name} colors={palette.colors} />
          <PalettePdfExport name={palette.name} colors={palette.colors} />
        </div>
      </section>

      <section className="mb-12">
        <h2 className={sectionHeading}>Share this palette</h2>
        <ShareButtons
          url={pageUrl}
          title={`${palette.name} color palette — ${hexText}`}
          media={`${SITE_URL}/palette/${palette.id}-${palette.slug}/opengraph-image`}
        />
      </section>

      <section className="mb-14">
        <PaletteVariations colors={palette.colors} />
      </section>

      <section className="mb-14">
        <SimilarVariations colors={palette.colors} />
      </section>

      {similar.length > 0 && (
        <section>
          <div className="mb-5 flex items-end justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
              Similar palettes
            </h2>
            <Link
              href="/palettes"
              className="text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
            >
              Browse all
            </Link>
          </div>
          <PaletteGrid palettes={similar} />
        </section>
      )}
    </article>
  );
}
