import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import {
  NAMED_COLORS,
  namedColorBySlug,
  namedColorSlug,
} from "@/lib/named-colors";
import {
  hexToRgb,
  hexToHsl,
  hexToHsv,
  hexToCmyk,
  shades,
  tints,
  tones,
  similarColors,
  closestNamedColor,
  textContrast,
  familyOf,
} from "@/lib/color";
import { familyContent } from "@/lib/seo-data";
import { getColorPsychology } from "@/lib/color-psychology";
import { breadcrumbJsonLd, itemListJsonLd, faqJsonLd, webPageJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SwatchList } from "@/components/swatch-row";
import { ColorFamilyLinks, StyleLinks, RelatedTools } from "@/components/related-links";
import { SeoInternalLinks } from "@/components/seo-internal-links";
import { PageHeader } from "@/components/page-header";

type Props = PageProps<"/color/[name]">;

export function generateStaticParams() {
  return NAMED_COLORS.map((c) => ({ name: namedColorSlug(c.name) }));
}

export function generateMetadata({ params }: Props): Promise<Metadata> {
  return Promise.resolve(params).then(({ name }) => {
    const color = namedColorBySlug(name);
    if (!color) return {};
    const family = familyOf(color.hex);
    const familyInfo = familyContent(family);
    const useCaseList = familyInfo?.useCases?.slice(0, 3).map((u) => u.title.toLowerCase()).join(", ") ?? `${family} design, branding and web projects`;
    const title = `${color.name} — Hex Code, RGB, HSL & Color Palettes`;
    const description = `${color.name} (#${color.hex}) — RGB, HSL, HSV and CMYK values with shades, tints and complementary colors. Use it for ${useCaseList}.`;
    const url = `${SITE_URL}/color/${name}`;
    const ogImage = `${SITE_URL}/og?hex=%23${color.hex}&size=1200x630`;

    return {
      title,
      description,
      alternates: { canonical: url },
      openGraph: {
        title: `${color.name} — Hex Code, RGB, HSL & Color Palettes`,
        description,
        url,
        siteName: SITE_NAME,
        type: "article",
        tags: [color.name, color.family, "color", "hex", "palette", "design"],
        images: [
          {
            url: ogImage,
            width: 1200,
            height: 630,
            alt: `${color.name} color swatch — #${color.hex}`,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: `${color.name} — Hex Code, RGB, HSL & Color Palettes`,
        description,
        images: [ogImage],
      },
    };
  });
}

export default async function NamedColorPage(props: Props) {
  const { name } = await props.params;
  const color = namedColorBySlug(name);
  if (!color) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <Suspense
        fallback={
          <div className="h-8 w-72 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />
        }
      >
        <NamedColorContent color={color} />
      </Suspense>
    </div>
  );
}

async function NamedColorContent({ color }: { color: (typeof NAMED_COLORS)[number] }) {
  const name = namedColorSlug(color.name);

  const rgb = hexToRgb(color.hex);
  const hsl = hexToHsl(color.hex);
  const hsv = hexToHsv(color.hex);
  const cmyk = hexToCmyk(color.hex);
  const family = familyOf(color.hex);
  const familyInfo = familyContent(family);
  const sims = similarColors(color.hex, NAMED_COLORS.map((c) => c.hex), 9).map((hex) => {
    const n = closestNamedColor(hex);
    return {
      name: n.name,
      hex,
      url: `/color/${namedColorSlug(n.name)}`,
    };
  });
  const shadesList = shades(color.hex, 9);
  const tintsList = tints(color.hex, 9);
  const tonesList = tones(color.hex, 9);

  const faqs = [
    {
      q: `What is the hex code for ${color.name.toLowerCase()}?`,
      a: `${color.name} is #${color.hex} in hex format. In RGB it is rgb(${rgb?.r}, ${rgb?.g}, ${rgb?.b}), and in HSL it is hsl(${hsl?.h}, ${hsl?.s}%, ${hsl?.l}%).`,
    },
    {
      q: `What colors go well with ${color.name.toLowerCase()}?`,
      a: `${familyInfo?.intro ?? ""} Pair #${color.hex} with ${familyInfo?.matching?.slice(0, 4).join(", ") ?? "white and grey"} for balanced, accessible designs.`,
    },
    {
      q: `How do I use ${color.name.toLowerCase()} in CSS?`,
      a: `Use it directly: background-color: #${color.hex}; or background: rgb(${rgb?.r}, ${rgb?.g}, ${rgb?.b});. For semi-transparency, use rgba(${rgb?.r}, ${rgb?.g}, ${rgb?.b}, 0.6).`,
    },
  ];

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Colors", href: "/color" },
          { name: color.name, href: `/color/${name}` },
        ]}
      />

      <PageHeader
        eyebrow="Color reference"
        title={`${color.name} Color`}
        description={color.blurb}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <div
            className="flex h-48 items-end rounded-2xl border border-zinc-200 p-4 dark:border-zinc-700"
            style={{ background: `#${color.hex}` }}
          >
            <span
              className="rounded-full px-3 py-1 text-sm font-bold"
              style={{ background: "#ffffff22", color: textContrast(color.hex) }}
            >
              #{color.hex}
            </span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {[
              { label: "RGB", value: rgb ? `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` : "" },
              { label: "RGBA", value: rgb ? `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 1)` : "" },
              { label: "HSL", value: hsl ? `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` : "" },
              { label: "HSV", value: hsv ? `hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)` : "" },
              { label: "CMYK", value: cmyk ? `cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)` : "" },
              { label: "Family", value: family },
            ].map((row) => (
              <div key={row.label} className="rounded-lg border border-zinc-100 px-3 py-2 dark:border-zinc-800">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-zinc-400">{row.label}</p>
                <p className="font-mono text-xs text-zinc-800 dark:text-zinc-200">{row.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <section aria-labelledby="shades-heading">
            <h2 id="shades-heading" className="mb-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Shades of {color.name}
            </h2>
            <SwatchStrip colors={shadesList} />
          </section>
          <section aria-labelledby="tints-heading">
            <h2 id="tints-heading" className="mb-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Tints of {color.name}
            </h2>
            <SwatchStrip colors={tintsList} />
          </section>
          <section aria-labelledby="tones-heading">
            <h2 id="tones-heading" className="mb-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Tones of {color.name}
            </h2>
            <SwatchStrip colors={tonesList} />
          </section>

          <pre className="overflow-x-auto rounded-xl bg-zinc-900 p-4 text-xs leading-relaxed text-zinc-100 dark:bg-zinc-950 dark:text-zinc-200">
            <code>{`/* ${color.name} — #${color.hex} */\n.${namedColorSlug(color.name)} {\n  background-color: #${color.hex};\n  color: ${textContrast(color.hex)};\n}`}</code>
          </pre>
        </div>
      </div>

      {familyInfo && (
        <section className="mt-10" aria-labelledby="about-family-heading">
          <h2 id="about-family-heading" className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {color.name} in the {family} color family
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            {familyInfo.intro}
          </p>
        </section>
      )}

      {(() => {
        const psych = getColorPsychology(color.hex);
        if (!psych) return null;
        return (
          <section className="mt-10" aria-labelledby="psychology-heading">
            <h2 id="psychology-heading" className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              {color.name} color psychology &amp; meaning
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 mb-4">
              <strong>{color.name}</strong> is associated with {psych.meaning.toLowerCase()}. 
              It evokes feelings of {psych.emotions.join(", ")}.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 max-w-3xl">
              <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-400 mb-2">Common applications</h3>
                <ul className="space-y-1">
                  {psych.applications.map((a) => (
                    <li key={a} className="text-sm text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-400 mb-2">Symbolism by culture</h3>
                <dl className="space-y-2">
                  {Object.entries(psych.symbolism).map(([culture, meaning]) => (
                    <div key={culture}>
                      <dt className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 capitalize">{culture}</dt>
                      <dd className="text-sm text-zinc-700 dark:text-zinc-300">{meaning}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>
        );
      })()}

      <section className="mt-10" aria-labelledby="usage-heading">
        <h2 id="usage-heading" className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Using {color.name} in design
        </h2>
        <div className="space-y-3 max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          <p>
            {color.name} (#${color.hex}) works well as a {family === "blue" || family === "teal" || family === "navy" ? "primary or accent" : family === "red" || family === "orange" ? "CTA or accent" : "background or accent"} color in modern web design. 
            Its {hsl ? `hue of ${hsl.h}° places it firmly in the ${family} family` : 'values make it versatile'} for 
            both light and dark themes.
          </p>
          <p>
            For accessible text on a {color.name} background, use {textContrast(color.hex)} as the text color. 
            This combination {rgb ? `provides sufficient contrast for readable body text` : 'works well for headings and large text'}.
          </p>
          <p>
            Pair {color.name.toLowerCase()} with colors from the {familyInfo?.matching?.slice(0, 3).join(", ") || "same family"} palette 
            for harmonious combinations, or use its complementary color for high-contrast accents.
          </p>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="similar-heading">
        <h2 id="similar-heading" className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Colors similar to {color.name}
        </h2>
        <SwatchList items={sims} />
      </section>

      <section className="mt-10" aria-labelledby="color-faq-heading">
        <h2 id="color-faq-heading" className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          {color.name} color FAQs
        </h2>
        <div className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
          {faqs.map((f) => (
            <div key={f.q} className="p-4">
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{f.q}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Colors", href: "/color" },
              { name: color.name, href: `/color/${name}` },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            itemListJsonLd(sims.map((s) => ({ name: `${s.name} color`, url: s.url }))),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              url: `${SITE_URL}/color/${name}`,
              name: `${color.name} — Hex Code, RGB, HSL & Color Palettes`,
              description: `${color.name} (#${color.hex}) — RGB, HSL, HSV and CMYK values with shades, tints and complementary colors.`,
              datePublished: "2026-08-17T00:00:00.000Z",
              dateModified: "2026-08-17T00:00:00.000Z",
            }),
          ),
        }}
      />

      <ColorFamilyLinks />
      <StyleLinks />
      <RelatedTools />

      <SeoInternalLinks
        currentPage={`/color/${name}`}
        colorFamily={family}
        relatedPages={[
          ...(familyInfo
            ? familyInfo.matching.slice(0, 3).map((m) => ({
                href: `/palettes/${m}`,
                label: `${m.charAt(0).toUpperCase() + m.slice(1)} palettes`,
                description: `Browse ${m} color palettes for your next project`,
              }))
            : []),
          ...(sims.slice(0, 3).map((s) => ({
                href: s.url,
                label: `${s.name} color`,
                description: `Explore ${s.name} (${s.hex}) and similar shades`,
              }))),
          ...(familyInfo
            ? [{ href: `/palettes/${family}`, label: `${familyInfo.title} color palettes`, description: `All palettes in the ${familyInfo.title.toLowerCase()} color family` }]
            : []),
          { href: "/color-palette-generator", label: "Color palette generator", description: "Build a palette around this color in seconds" },
          { href: "/color-converter", label: "Color converter", description: "Convert this color between HEX, RGB, HSL and CMYK" },
        ]}
      />
    </>
  );
}

function SwatchStrip({ colors }: { colors: string[] }) {
  return (
    <div className="flex h-12 overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
      {colors.map((c, i) => (
        <div key={i} className="flex-1" style={{ background: `#${c}` }} title={`#${c}`} />
      ))}
    </div>
  );
}
