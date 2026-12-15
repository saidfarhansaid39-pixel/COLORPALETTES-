import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getHexPalettes } from "@/lib/data";
import { normalizeHex, hexToRgb, colorDisplayName, textContrast } from "@/lib/color";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { HEX_PAGE_SEO } from "@/lib/seo-data";
import { breadcrumbJsonLd, faqJsonLd, JsonLd } from "@/lib/seo";
import { PaletteGrid } from "@/components/palette-grid";
import { PaletteGridSkeleton } from "@/components/skeleton";
import { PaletteLayout } from "@/components/palette-layout";
import { StyleLinks } from "@/components/related-links";

type Props = PageProps<"/color/hex/[hex]">;

export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { hex } = await params;
  const normalized = normalizeHex(hex);
  if (!normalized) return {};
  const name = colorDisplayName(normalized);
  const rgb = hexToRgb(normalized);
  const title = `#${normalized} (${name}) Color — Hex, RGB, HSL`;
  const description = rgb
    ? `The color #${normalized} (${name}) with hex code, RGB value rgb(${rgb.r}, ${rgb.g}, ${rgb.b}) and more. Browse palettes that use this beautiful ${name} color.`
    : `Browse palettes that use the color #${normalized}.`;
  const url = `${SITE_URL}/color/hex/${normalized}`;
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
      tags: [name, "color", "hex", "palette", "design"],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `#${normalized} (${name}) color swatch`,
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
}

export default async function HexColorPage(props: Props) {
  const { hex } = await props.params;
  const normalized = normalizeHex(hex);
  if (!normalized) notFound();
  if (hex !== normalized) redirect(`/color/hex/${normalized}`);

  return (
    <PaletteLayout>
      <Suspense
        fallback={
          <div className="h-8 w-72 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />
        }
      >
        <HexHeader normalized={normalized} />
      </Suspense>
      <Suspense fallback={<PaletteGridSkeleton />}>
        <HexPalettes normalized={normalized} />
      </Suspense>
    </PaletteLayout>
  );
}

function HexHeader({ normalized }: { normalized: string }) {
  const name = colorDisplayName(normalized);
  const rgb = hexToRgb(normalized);

  return (
    <header className="mb-8 flex flex-wrap items-center gap-6">
      <div
        className="flex h-24 w-24 items-center justify-center rounded-2xl border border-[var(--border)] shadow-sm"
        style={{ background: `#${normalized}` }}
      >
        <span className="text-sm font-bold" style={{ color: textContrast(normalized) }}>
          #{normalized}
        </span>
      </div>
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-4xl">
          #{normalized} — {name} Color
        </h1>
        {rgb && (
          <p className="mt-1 text-base text-[var(--muted)]">
            RGB({rgb.r}, {rgb.g}, {rgb.b}) · HEX #{normalized}
          </p>
        )}
        <div className="mt-3 flex flex-wrap gap-2">
          {["red", "orange", "yellow", "green", "blue", "purple", "pink", "brown", "black", "grey", "white"].map(
            (bucket) => (
              <Link key={bucket} href={`/palettes?color=${bucket}`} className="chip capitalize">
                {bucket}
              </Link>
            ),
          )}
        </div>
      </div>
    </header>
  );
}

async function HexPalettes({ normalized }: { normalized: string }) {
  const palettes = await getHexPalettes(normalized);

  if (palettes.length === 0) {
    return (
      <div className="py-12 text-center text-zinc-500 dark:text-zinc-400">
        No palettes contain #{normalized} yet.{" "}
        <Link href="/create" className="underline hover:text-zinc-900 dark:hover:text-zinc-100">
          Create one →
        </Link>
      </div>
    );
  }

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Colors", href: "/color" },
          { name: `#${normalized}`, href: `${SITE_URL}/color/hex/${normalized}` },
        ])}
      />
      <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        Palettes using #{normalized}
      </h2>
      <PaletteGrid palettes={palettes} />

      <section aria-labelledby="faq-heading" className="mt-12">
        <h2 id="faq-heading" className="mb-4 font-display text-xl font-medium text-zinc-900 dark:text-zinc-50">
          Frequently asked questions
        </h2>
        <div className="rounded-xl border border-zinc-200 divide-y dark:border-zinc-800">
          {HEX_PAGE_SEO.faqs.map((faq, i) => (
            <div key={i} className="px-5 py-4">
              <h3 className="font-medium text-zinc-900 dark:text-zinc-50">{faq.q}</h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <JsonLd data={faqJsonLd(HEX_PAGE_SEO.faqs)} />
      <StyleLinks />
    </>
  );
}
