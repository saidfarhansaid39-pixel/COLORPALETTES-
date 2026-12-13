import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { industryContent, INDUSTRY_SLUGS } from "@/lib/seo-data";
import type { IndustryContent } from "@/lib/seo-data";
import { textContrast } from "@/lib/color";
import { getIndustryPalettes } from "@/lib/data";
import { industryRule } from "@/lib/industry-rules";
import { breadcrumbJsonLd, faqJsonLd, collectionPageJsonLd, itemListJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { IndustryLinks, RelatedTools } from "@/components/related-links";
import { PageHeader } from "@/components/page-header";
import { DesignPreview } from "@/components/design-preview";
import { PaletteGrid } from "@/components/palette-grid";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Props = PageProps<"/color-palettes/[industry]">;

export function generateStaticParams() {
  return INDUSTRY_SLUGS.map((industry) => ({ industry }));
}

export function generateMetadata({ params }: Props): Promise<Metadata> {
  return Promise.resolve(params).then(({ industry }) => {
    const content = industryContent(industry);
    if (!content) return {};
    const title = `${content.title} Color Palettes – ${content.tagline}`;
    const url = `${SITE_URL}/color-palettes/${industry}`;
    const ogImage = `${SITE_URL}/opengraph-image`;

    return {
      title,
      description: content.intro.slice(0, 155),
      alternates: { canonical: url },
      openGraph: {
        title,
        description: content.intro.slice(0, 155),
        url,
        siteName: SITE_NAME,
        type: "article",
        tags: [content.title.toLowerCase(), "color palette", "industry", "design", "ui"],
        images: [
          {
            url: ogImage,
            width: 1200,
            height: 630,
            alt: `${content.title} industry color palettes`,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description: content.intro.slice(0, 155),
        images: [ogImage],
      },
    };
  });
}

export default async function IndustryPage(props: Props) {
  const { industry } = await props.params;
  const content = industryContent(industry);
  if (!content) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <Suspense
        fallback={
          <div className="h-8 w-72 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />
        }
      >
        <IndustryPageContent content={content} industry={industry} />
      </Suspense>
    </div>
  );
}

async function IndustryPageContent({
  content,
  industry,
}: {
  content: IndustryContent;
  industry: string;
}) {
  const palettes = await getIndustryPalettes(industry, 12);
  const previewPalettes = palettes.map((palette) => ({
    name: palette.name,
    colors: palette.colors,
    href: `/palette/${palette.id}-${palette.slug}`,
  }));
  const rule = industryRule(industry);

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Color Palettes", href: "/color-palettes" },
          { name: content.title, href: `/color-palettes/${industry}` },
        ]}
      />

      <PageHeader
        eyebrow="Industry palette"
        title={`${content.title} Color Palettes`}
        description={
          <>
            <span className="font-semibold text-[var(--foreground)]">{content.tagline}</span>
            <br />
            {content.intro}
          </>
        }
      />

      <UiPreview content={content} />

      {content.body && content.body.length > 0 && (
        <section className="prose-body mt-8 max-w-3xl">
          {content.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </section>
      )}

      {previewPalettes.length > 0 && (
        <DesignPreview
          name={`${content.title} palette`}
          colors={previewPalettes[0].colors}
          href={previewPalettes[0].href}
          palettes={previewPalettes}
          defaultTemplate={rule?.template}
          heading={`See ${content.title.toLowerCase()} palettes in real design`}
          description={`Preview curated ${content.title.toLowerCase()} palettes in realistic website and branding contexts. Switch templates, change light or dark mode, select a palette, and copy the exact hex codes.`}
        />
      )}

      {palettes.length > 0 && (
        <section className="mt-12" aria-labelledby="industry-palettes-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="section-label mb-2">Curated from the library</p>
              <h2 id="industry-palettes-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
                {content.title} color palettes
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
                Real palettes selected from the ColorPalettes library based on tags, color families, and tones that fit {content.title.toLowerCase()} design.
              </p>
            </div>
          </div>
          <PaletteGrid palettes={palettes} />
        </section>
      )}

      <section className="mt-12" aria-labelledby="roles-heading">
        <h2 id="roles-heading" className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
          The {content.title} color system
        </h2>
        <div className="card overflow-hidden">
          <table className="w-full text-left text-base">
            <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
              <tr>
                <th className="px-4 py-2.5 font-semibold text-[var(--muted)]">Role</th>
                <th className="px-4 py-2.5 font-semibold text-[var(--muted)]">Color</th>
                <th className="px-4 py-2.5 font-semibold text-[var(--muted)]">HEX</th>
                <th className="px-4 py-2.5 font-semibold text-[var(--muted)]">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {content.roles.map((r) => (
                <tr key={r.role}>
                  <td className="px-4 py-2.5 font-semibold text-[var(--foreground)]">{r.role}</td>
                  <td className="px-4 py-2.5">
                    <span
                      className="inline-block h-6 w-10 rounded-md border border-zinc-200 dark:border-zinc-700"
                      style={{ background: `#${r.hex}` }}
                    />
                  </td>
                  <td className="px-4 py-2.5 font-mono text-xs text-zinc-600 dark:text-zinc-300">#{r.hex}</td>
                  <td className="px-4 py-2.5 text-zinc-600 dark:text-zinc-300">{r.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="rationale-heading">
        <h2 id="rationale-heading" className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
          Why this {content.title.toLowerCase()} palette works
        </h2>
        <ul className="space-y-2">
          {content.rationale.map((r, i) => (
            <li key={i} className="flex gap-3 text-base leading-relaxed text-[var(--muted)]">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--primary-soft)] text-xs font-bold text-[var(--primary)]">
                {i + 1}
              </span>
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="accessibility-heading">
        <h2 id="accessibility-heading" className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
          Accessibility of this palette
        </h2>
        <div className="card p-5 text-base leading-relaxed text-[var(--muted)]">
          {content.accessibility}
        </div>
      </section>

      <section className="mt-10" aria-labelledby="industry-faq-heading">
        <h2 id="industry-faq-heading" className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
          {content.title} color palette FAQs
        </h2>
        <div className="card divide-y divide-[var(--border)] overflow-hidden">
          {content.faqs.map((f) => (
            <div key={f.q} className="p-5">
              <h3 className="text-base font-semibold text-[var(--foreground)]">{f.q}</h3>
              <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Color Palettes", href: "/color-palettes" },
              { name: content.title, href: `/color-palettes/${industry}` },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(content.faqs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            collectionPageJsonLd({
              name: `${content.title} color palettes`,
              description: content.tagline,
              url: `/color-palettes/${industry}`,
              items: content.roles.map((r) => ({
                name: `${r.role} – #${r.hex}`,
                url: `/color-palettes/${industry}#role-${r.role.toLowerCase().replace(/\s+/g, "-")}`,
              })),
            }),
          ),
        }}
      />
      {previewPalettes.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              itemListJsonLd(
                previewPalettes.map((palette) => ({
                  name: palette.name,
                  url: palette.href ?? `/color-palettes/${industry}`,
                })),
              ),
            ),
          }}
        />
      )}

      <IndustryLinks />
      <RelatedTools />
    </>
  );
}

function UiPreview({ content }: { content: IndustryContent }) {
  const role = (name: string) => content.roles.find((r) => r.role === name)?.hex ?? "2563EB";
  const primary = role("Primary");
  const bg = role("Background");
  const surface = role("Surface");
  const text = role("Text");
  const muted = role("Muted text") ?? role("Border");

  return (
    <div
      className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-700"
      style={{ background: `#${bg}` }}
    >
      <div
        className="rounded-xl border border-black/5 p-5"
        style={{ background: `#${surface}` }}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-black"
            style={{ background: `#${primary}`, color: textContrast(primary) }}
          >
            {content.title.slice(0, 1)}
          </span>
          <div>
            <p className="text-sm font-bold" style={{ color: `#${text}` }}>
              {content.title} UI preview
            </p>
            <p className="text-[11px]" style={{ color: `#${muted}` }}>
              Live demo with the palette colors below
            </p>
          </div>
          <button
            type="button"
            className="ml-auto rounded-lg px-4 py-2 text-xs font-semibold"
            style={{ background: `#${primary}`, color: textContrast(primary) }}
          >
            Primary CTA
          </button>
        </div>
        <div className="mt-4 space-y-2">
          <div className="h-2.5 rounded-full" style={{ background: `#${primary}` }} />
          <div className="h-2.5 w-2/3 rounded-full" style={{ background: `#${muted}` }} />
          <div className="h-2.5 w-1/2 rounded-full" style={{ background: `#${muted}` }} />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {content.roles.slice(0, 5).map((r) => (
            <span
              key={r.role}
              className="rounded-full px-2.5 py-1 text-[10px] font-semibold"
              style={{ background: `#${r.hex}`, color: textContrast(r.hex) }}
              title={r.purpose}
            >
              #{r.hex}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
