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
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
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

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end">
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
          className="mb-0"
        />
        <div className="card overflow-hidden border-[var(--border)] p-2 shadow-sm">
          <UiPreview content={content} framed={false} />
          <div className="flex flex-wrap gap-2 px-2 pb-2 pt-3">
            {content.roles.slice(0, 6).map((role) => (
              <span
                key={role.role}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] text-[var(--muted)]"
              >
                <span
                  className="h-3 w-3 rounded-full border border-black/10"
                  style={{ background: `#${role.hex}` }}
                />
                <span className="font-medium text-[var(--foreground)]">{role.role}</span>
                <span className="font-mono-codes text-[10px]">#{role.hex}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {content.body && content.body.length > 0 && (
        <section className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="prose-body max-w-none rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7">
            <p className="section-label mb-3">Why it works</p>
            {content.body.map((p, i) => (
              <p key={i} className={i === 0 ? "mt-0" : undefined}>{p}</p>
            ))}
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[linear-gradient(180deg,var(--surface),var(--surface-soft))] p-6">
            <p className="section-label mb-3">Palette at a glance</p>
            <h2 className="text-xl font-bold tracking-tight text-[var(--foreground)]">
              Built for {content.title.toLowerCase()} brands
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              Use the primary for action, keep neutrals dominant, and reserve the accent for moments that need attention.
            </p>
            <div className="mt-5 space-y-3">
              {content.roles.slice(0, 4).map((role) => (
                <div key={role.role} className="flex items-center gap-3">
                  <span className="h-10 w-10 shrink-0 rounded-xl border border-black/10 shadow-sm" style={{ background: `#${role.hex}` }} />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[var(--foreground)]">{role.role}</p>
                    <p className="truncate text-xs text-[var(--muted)]">{role.purpose}</p>
                  </div>
                  <span className="ml-auto font-mono-codes text-xs text-[var(--faint)]">#{role.hex}</span>
                </div>
              ))}
            </div>
          </div>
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
        <section className="mt-14" aria-labelledby="industry-palettes-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] px-5 py-5 sm:px-6">
            <div>
              <p className="section-label mb-2">Curated from the library</p>
              <h2 id="industry-palettes-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
                {content.title} color palettes
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
                Real palettes selected from the ColorPalettes library based on tags, color families, and tones that fit {content.title.toLowerCase()} design.
              </p>
            </div>
            <div className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--muted)]">
              {palettes.length} palettes
            </div>
          </div>
          <PaletteGrid palettes={palettes} />
        </section>
      )}

      <section className="mt-14" aria-labelledby="roles-heading">
        <div className="mb-6 max-w-3xl">
          <p className="section-label mb-2">Color system</p>
          <h2 id="roles-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
            The {content.title.toLowerCase()} color system
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
            Each color has a job. Use this system to keep {content.title.toLowerCase()} interfaces consistent, readable, and easy to scale.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {content.roles.map((r) => (
            <div key={r.role} className="card group overflow-hidden">
              <div className="flex items-center gap-3 border-b border-[var(--border)] p-4">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-black/10 text-[10px] font-bold shadow-sm"
                  style={{ background: `#${r.hex}`, color: textContrast(r.hex) }}
                >
                  Aa
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-[var(--foreground)]">{r.role}</p>
                  <p className="font-mono-codes text-xs text-[var(--muted)]">#{r.hex}</p>
                </div>
              </div>
              <p className="p-4 text-sm leading-relaxed text-[var(--muted)]">{r.purpose}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]" aria-labelledby="rationale-heading">
        <div>
          <p className="section-label mb-2">Design rationale</p>
          <h2 id="rationale-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
            Why this {content.title.toLowerCase()} palette works
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--muted)]">
            Practical color decisions that make the palette usable in real interfaces, branding, and marketing.
          </p>
        </div>
        <div className="grid gap-3">
          {content.rationale.map((r, i) => (
            <div key={i} className="card flex gap-4 p-4 sm:p-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-sm font-bold text-[var(--primary)]">
                {i + 1}
              </span>
              <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-base">{r}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14" aria-labelledby="accessibility-heading">
        <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
          <div className="border-b border-[var(--border)] bg-[linear-gradient(135deg,var(--primary-soft),transparent_55%)] px-5 py-5 sm:px-6">
            <p className="section-label mb-2">Accessibility</p>
            <h2 id="accessibility-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
              Accessibility of this palette
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
              Check contrast before using light text on color, and keep important actions visually clear.
            </p>
          </div>
          <div className="grid gap-6 px-5 py-5 sm:px-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-base">{content.accessibility}</p>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--faint)]">Quick checks</p>
              <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
                <li className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />Use dark text on light surfaces for body copy.</li>
                <li className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />Reserve pale accents for backgrounds, not small text.</li>
                <li className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />Test buttons and links in both light and dark contexts.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-14" aria-labelledby="industry-faq-heading">
        <div className="mb-6 max-w-3xl">
          <p className="section-label mb-2">FAQ</p>
          <h2 id="industry-faq-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
            {content.title} color palette FAQs
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
            Common questions about using {content.title.toLowerCase()} colors in branding, websites, and UI.
          </p>
        </div>
        <div className="grid gap-3 lg:grid-cols-2">
          {content.faqs.map((f) => (
            <details key={f.q} className="card group p-0 open:shadow-sm">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 text-base font-semibold text-[var(--foreground)]">
                <span>{f.q}</span>
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-soft)] text-xs text-[var(--muted)] transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="border-t border-[var(--border)] px-5 py-4">
                <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-base">{f.a}</p>
              </div>
            </details>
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

function UiPreview({ content, framed = true }: { content: IndustryContent; framed?: boolean }) {
  const role = (name: string) => content.roles.find((r) => r.role === name)?.hex ?? "2563EB";
  const primary = role("Primary");
  const bg = role("Background");
  const surface = role("Surface");
  const text = role("Text");
  const muted = role("Muted text") ?? role("Border");

  return (
    <div
      className={framed ? "rounded-2xl border border-zinc-200 p-6 dark:border-zinc-700" : "rounded-xl p-5 sm:p-6"}
      style={{ background: `#${bg}` }}
    >
      <div
        className="rounded-xl border border-black/5 p-5 shadow-sm"
        style={{ background: `#${surface}` }}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl text-xs font-black shadow-sm"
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
            className="ml-auto rounded-lg px-4 py-2 text-xs font-semibold shadow-sm"
            style={{ background: `#${primary}`, color: textContrast(primary) }}
          >
            Primary CTA
          </button>
        </div>
        <div className="mt-5 space-y-2.5">
          <div className="h-2.5 rounded-full" style={{ background: `#${primary}` }} />
          <div className="h-2.5 w-2/3 rounded-full" style={{ background: `#${muted}` }} />
          <div className="h-2.5 w-1/2 rounded-full" style={{ background: `#${muted}` }} />
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {content.roles.slice(0, 3).map((r) => (
            <div key={r.role} className="rounded-lg border border-black/5 p-2.5" style={{ background: `#${bg}` }}>
              <div className="h-8 rounded-md" style={{ background: `#${r.hex}` }} />
              <p className="mt-2 text-[10px] font-semibold" style={{ color: `#${text}` }}>{r.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
