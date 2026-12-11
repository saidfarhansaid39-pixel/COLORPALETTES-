import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllTagSlugs, getTag } from "@/lib/data";
import type { TagDTO } from "@/lib/data";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import {
  familyContent,
  styleContent,
  STYLE_CONTENT,
} from "@/lib/seo-data";
import type { FamilyContent, StyleContent } from "@/lib/seo-data";
import { COLOR_FAMILIES } from "@/lib/named-colors";
import { hexToHsl } from "@/lib/color";
import { generatePaletteSet } from "@/lib/palette-engine";
import type { PaletteMode } from "@/lib/palette-engine";
import { tagMetadata, faqJsonLd, breadcrumbJsonLd, tagCollectionJsonLd, tagFaqs, buildTagIntro, webPageJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PaletteFeed } from "@/components/palette-feed";
import { SwatchRow } from "@/components/swatch-row";
import { PageHeader } from "@/components/page-header";
import {
  ColorFamilyLinks,
  StyleLinks,
  RelatedTools,
} from "@/components/related-links";
import { SeoInternalLinks } from "@/components/seo-internal-links";

type Props = PageProps<"/palettes/[slug]">;

type PageKind =
  | { kind: "family"; family: string; content: FamilyContent }
  | { kind: "style"; style: string; content: StyleContent }
  | { kind: "tag"; tag: TagDTO };

async function resolveKind(slug: string): Promise<PageKind | null> {
  const fam = familyContent(slug);
  if (fam) return { kind: "family", family: slug, content: fam };
  const style = styleContent(slug);
  if (style) return { kind: "style", style: slug, content: style };
  const tag = await getTag(slug);
  if (tag) return { kind: "tag", tag };
  return null;
}

const STYLE_MODE: Record<string, PaletteMode> = {
  pastel: "pastel",
  neon: "neon",
  luxury: "luxury",
  minimalist: "minimalist",
  modern: "modern",
  vintage: "vintage",
  retro: "vintage",
  natural: "earth",
  "earth-tone": "earth",
  warm: "earth",
  cool: "harmonious",
  neutral: "neutral",
  dark: "dark",
  light: "pastel",
  aesthetic: "modern",
};

function representativeHue(hex: string): number {
  return hexToHsl(hex)?.h ?? 220;
}

export async function generateStaticParams() {
  const tagSlugs = await getAllTagSlugs();
  const slugs = new Set<string>([
    ...tagSlugs,
    ...COLOR_FAMILIES.map((f) => f.key),
    ...Object.keys(STYLE_CONTENT),
  ]);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  const kind = await resolveKind(slug);
  if (!kind) return {};

  const sp = await searchParams;
  const page = Number(sp.page) || 1;
  const hasFilters =
    (typeof sp.sort === "string" && sp.sort !== "new") ||
    typeof sp.period === "string" ||
    (typeof sp.color === "string" && sp.color.length > 0) ||
    (typeof sp.count === "string" && sp.count.length > 0) ||
    (typeof sp.layout === "string" && sp.layout.length > 0);
  const noindex = page > 1 || hasFilters;

  if (kind.kind === "tag") {
    const base = tagMetadata(kind.tag);
    return { ...base, robots: noindex ? { index: false, follow: true } : undefined };
  }

  const { title } = kind.content;
  const url = `${SITE_URL}/palettes/${slug}`;
  const ogImage = `${SITE_URL}/opengraph-image`;
  const robots = noindex ? { index: false, follow: true } : undefined;

  if (kind.kind === "family") {
    const matchingNames = kind.content.matching.slice(0, 3).map((m) => m.charAt(0).toUpperCase() + m.slice(1)).join(", ");
    const familyTitle = `${title} Color Palettes — ${matchingNames} & More Schemes`;
    return {
      title: familyTitle,
      description: kind.content.intro.slice(0, 155),
      alternates: { canonical: url },
      robots,
      openGraph: {
        title: familyTitle,
        description: kind.content.intro.slice(0, 155),
        url,
        siteName: SITE_NAME,
        type: "article",
        tags: [title.toLowerCase(), "color palette", "hex codes", "combinations", "design"],
        images: [
          {
            url: ogImage,
            width: 1200,
            height: 630,
            alt: `${title} color palettes collection`,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: familyTitle,
        description: kind.content.intro.slice(0, 155),
        images: [ogImage],
      },
    };
  }
  const styleTitle = `${title} Color Palettes — ${kind.content.char[0]}`;
  return {
    title: styleTitle,
    description: kind.content.intro.slice(0, 155),
    alternates: { canonical: url },
    robots,
    openGraph: {
      title: styleTitle,
      description: kind.content.intro.slice(0, 155),
      url,
      siteName: SITE_NAME,
      type: "article",
      tags: [title.toLowerCase(), "color palette", "combinations", "design"],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${title} color palettes collection`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: styleTitle,
      description: kind.content.intro.slice(0, 155),
      images: [ogImage],
    },
  };
}

function getRelatedPagesForSlug(slug: string, kind: PageKind): { href: string; label: string; description: string }[] {
  const related: { href: string; label: string; description: string }[] = [];

  if (kind.kind === "family") {
    const familyLinks: Record<string, { href: string; label: string; description: string }[]> = {
      blue: [
        { href: "/palettes/navy-blue", label: "Navy palettes", description: "Deep navy palettes for corporate and luxury brands" },
        { href: "/palettes/teal", label: "Teal palettes", description: "Modern teal-blue combinations for startups and SaaS" },
        { href: "/palettes/purple", label: "Purple palettes", description: "Creative blue-violet palettes for tech and beauty" },
        { href: "/color/blue", label: "Blue color meaning", description: "Explore blue hex codes, psychology and design uses" },
      ],
      red: [
        { href: "/palettes/orange", label: "Orange palettes", description: "Warm orange palettes for food and creative brands" },
        { href: "/palettes/pink", label: "Pink palettes", description: "Soft red-pink palettes for beauty and fashion" },
        { href: "/color/red", label: "Red color meaning", description: "Explore red hex codes, psychology and design uses" },
      ],
      green: [
        { href: "/palettes/teal", label: "Teal palettes", description: "Blue-green palettes for healthcare and SaaS" },
        { href: "/palettes/earth-tone", label: "Earth-tone palettes", description: "Organic green and brown palettes for natural brands" },
        { href: "/color/green", label: "Green color meaning", description: "Explore green hex codes, psychology and design uses" },
      ],
    };
    related.push(...(familyLinks[kind.family] ?? [
      { href: `/color/${kind.family}`, label: `${kind.content.title} color meaning`, description: `Explore ${kind.family} hex codes, psychology and design uses` },
      { href: `/palettes/${kind.family === "blue" ? "navy-blue" : kind.family === "red" ? "orange" : "blue"}`, label: "Related palettes", description: "Browse similar color palette families" },
    ]));
  }

  if (kind.kind === "style") {
    const styleLinks: Record<string, { href: string; label: string; description: string }[]> = {
      modern: [
        { href: "/palettes/minimalist", label: "Minimalist palettes", description: "Clean minimal palettes with restrained accents" },
        { href: "/palettes/neon", label: "Neon palettes", description: "Electric neon palettes for dark backgrounds" },
      ],
      pastel: [
        { href: "/palettes/light", label: "Light palettes", description: "Bright, airy palettes for content-heavy sites" },
        { href: "/palettes/aesthetic", label: "Aesthetic palettes", description: "Curated dusty tones and soft gradients" },
      ],
      vintage: [
        { href: "/palettes/retro", label: "Retro palettes", description: "Bold 70s and 80s inspired color schemes" },
        { href: "/palettes/earth-tone", label: "Earth-tone palettes", description: "Warm terracotta and clay palettes" },
      ],
    };
    related.push(...(styleLinks[slug] ?? [
      { href: `/palettes/${slug === "modern" ? "minimalist" : "modern"}`, label: "Related style", description: "Browse palettes in a similar design style" },
    ]));
  }

  related.push(
    { href: "/color-palette-generator", label: "Color palette generator", description: "Create your own palette in 18 styles" },
    { href: "/color-contrast-checker", label: "Contrast checker", description: "Verify WCAG accessibility for any color pair" },
  );

  return related;
}

export default async function SlugPage(props: Props) {
  const { slug } = await props.params;
  const kind = await resolveKind(slug);
  if (!kind) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Suspense fallback={<div className="h-8 w-64 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />}>
        <SlugPageContent kind={kind} searchParams={props.searchParams} />
      </Suspense>

      <ColorFamilyLinks />
      <StyleLinks />
      <RelatedTools />
    </div>
  );
}

async function SlugPageContent({
  kind,
  searchParams,
}: {
  kind: PageKind;
  searchParams: Props["searchParams"];
}) {
  const slug =
    kind.kind === "family" ? kind.family : kind.kind === "style" ? kind.style : kind.tag.slug;
  const basePath = `/palettes/${slug}`;

  return (
    <>
      {kind.kind === "family" && <FamilyHeader slug={slug} content={kind.content} />}
      {kind.kind === "style" && <StyleHeader slug={slug} content={kind.content} />}
      {kind.kind === "tag" && <TagHeader tag={kind.tag} />}

      <Suspense fallback={null}>
        <SlugFeed
          searchParams={searchParams}
          basePath={basePath}
          kind={kind}
        />
      </Suspense>
    </>
  );
}

function FamilyHeader({ slug, content }: { slug: string; content: FamilyContent }) {
  return (
    <div className="mb-8">
      <Breadcrumbs items={[{ name: "Palettes", href: "/palettes" }, { name: content.title, href: `/palettes/${slug}` }]} />
      <PageHeader
        eyebrow="Color family"
        title={`${content.title} Color Palettes`}
        description={content.intro}
      />
    </div>
  );
}

function StyleHeader({ slug, content }: { slug: string; content: StyleContent }) {
  return (
    <div className="mb-8">
      <Breadcrumbs items={[{ name: "Palettes", href: "/palettes" }, { name: content.title, href: `/palettes/${slug}` }]} />
      <PageHeader
        eyebrow="Design style"
        title={`${content.title} Color Palettes`}
        description={content.intro}
      >
        <ul className="mt-4 max-w-3xl space-y-2 text-base text-[var(--muted)]">
          {content.char.map((c, i) => (
            <li key={i} className="flex gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]" />
              {c}
            </li>
          ))}
        </ul>
      </PageHeader>
    </div>
  );
}

function TagHeader({ tag }: { tag: TagDTO }) {
  return (
    <div className="mb-8">
      <Breadcrumbs items={[{ name: "Palettes", href: "/palettes" }, { name: tag.name, href: `/palettes/${tag.slug}` }]} />
      <PageHeader
        eyebrow="Palette theme"
        title={`${tag.name} Color Palettes`}
        description={`Browse ${tag.paletteCount} curated ${tag.name.toLowerCase()} color palettes with hex codes, RGB values and CSS snippets for web, brand and UI design.`}
      >
        <p className="mt-3 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--faint)]">
          {tag.paletteCount} palettes
        </p>
      </PageHeader>
    </div>
  );
}

async function SlugFeed({
  searchParams,
  basePath,
  kind,
}: {
  searchParams: Props["searchParams"];
  basePath: string;
  kind: PageKind;
}) {
  const relatedPages = getRelatedPagesForSlug(
    kind.kind === "family" ? kind.family : kind.kind === "style" ? kind.style : kind.tag.slug,
    kind,
  );

  return (
    <div>
      {kind.kind === "family" && <FamilyContentSection family={kind.family} content={kind.content} />}
      {kind.kind === "style" && <StyleContentSection style={kind.style} content={kind.content} />}

      <section aria-labelledby="browse-heading" className="mt-10">
        <h2 id="browse-heading" className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Browse {kind.kind === "family" ? kind.content.title : kind.kind === "style" ? kind.content.title : kind.tag.name} palettes
        </h2>
        <PaletteFeed
          searchParams={searchParams}
          tag={kind.kind === "tag" ? kind.tag.slug : undefined}
          family={kind.kind === "family" ? kind.family : undefined}
          basePath={basePath}
        />
      </section>

      {kind.kind === "tag" && <TagContentSection tag={kind.tag} />}
      {kind.kind !== "tag" && <FaqSection content={kind.content} />}

      {kind.kind === "tag" && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(tagCollectionJsonLd(kind.tag)),
          }}
        />
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Palettes", href: "/palettes" },
              { name: kind.kind === "tag" ? kind.tag.name : kind.content.title, href: basePath },
            ]),
          ),
        }}
      />
      {kind.kind !== "tag" && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              webPageJsonLd({
                url: `${SITE_URL}${basePath}`,
                name: `${kind.content.title} Color Palettes`,
                description: kind.content.intro.slice(0, 155),
                datePublished: "2026-08-17T00:00:00.000Z",
                dateModified: "2026-08-17T00:00:00.000Z",
              }),
            ),
          }}
        />
      )}

      <SeoInternalLinks
        currentPage={basePath}
        colorFamily={kind.kind === "family" ? kind.family : undefined}
        style={kind.kind === "style" ? kind.style : undefined}
        relatedPages={relatedPages}
      />
    </div>
  );
}

function TagContentSection({ tag }: { tag: TagDTO }) {
  const faqs = tagFaqs(tag);
  return (
    <div className="mt-10 space-y-8">
      <section aria-labelledby="tag-about-heading">
        <h2 id="tag-about-heading" className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          About {tag.name} color palettes
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          {buildTagIntro(tag)}
        </p>
      </section>

      <section aria-labelledby="tag-faq-heading">
        <h2 id="tag-faq-heading" className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          {tag.name} color palette FAQs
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
    </div>
  );
}

function FamilyContentSection({ family, content }: { family: string; content: FamilyContent }) {
  const famEntry = COLOR_FAMILIES.find((f) => f.key === family);
  const hue = famEntry ? representativeHue(famEntry.representative) : 220;
  const generated = generatePaletteSet("modern", 6, hue);
  const familyLinks = content.matching.map((m) => ({
    name: m.charAt(0).toUpperCase() + m.slice(1),
    url: `/palettes/${m}`,
    isLink: Boolean(familyContent(m)) || Boolean(styleContent(m)),
  }));

  return (
    <div className="mt-6 space-y-8">
      {content.body && content.body.length > 0 && (
        <section aria-labelledby="families-about">
          <h2 id="families-about" className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            About {content.title.toLowerCase()} palettes
          </h2>
          <div className="space-y-4 max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            {content.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="families-use-cases">
        <h2 id="families-use-cases" className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Where {content.title.toLowerCase()} palettes work best
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {content.useCases.map((u) => (
            <div key={u.title} className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
              <p className="font-medium text-zinc-900 dark:text-zinc-100">{u.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{u.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="families-generated">
        <h2 id="families-generated" className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          {content.title} palette combinations
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {generated.map((cols, i) => (
            <SwatchRow key={i} colors={cols} />
          ))}
        </div>
      </section>

      <section aria-labelledby="families-matching">
        <h2 id="families-matching" className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Colors that match {content.title.toLowerCase()}
        </h2>
        <div className="flex flex-wrap gap-2">
          {familyLinks.map((m) =>
            m.isLink ? (
              <a
                key={m.name}
                href={m.url}
                className="rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-sm text-zinc-700 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              >
                {m.name}
              </a>
            ) : (
              <span
                key={m.name}
                className="rounded-full border border-dashed border-zinc-300 px-3.5 py-1.5 text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400"
              >
                {m.name}
              </span>
            ),
          )}
        </div>
      </section>

      <section aria-labelledby="families-css">
        <h2 id="families-css" className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          {content.title} CSS variables
        </h2>
        <pre className="overflow-x-auto rounded-xl bg-zinc-900 p-4 text-sm text-zinc-100 dark:bg-zinc-950 dark:text-zinc-200">
          <code>{content.cssExample}</code>
        </pre>
      </section>
    </div>
  );
}

function StyleContentSection({ style, content }: { style: string; content: StyleContent }) {
  const mode = STYLE_MODE[style] ?? "modern";
  const generated = generatePaletteSet(mode, 6, content.seedHue);

  return (
    <div className="mt-6 space-y-8">
      {content.body && content.body.length > 0 && (
        <section aria-labelledby="styles-about">
          <h2 id="styles-about" className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            About {content.title.toLowerCase()} palettes
          </h2>
          <div className="space-y-4 max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            {content.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="styles-generated">
        <h2 id="styles-generated" className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          {content.title} palette combinations
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {generated.map((cols, i) => (
            <SwatchRow key={i} colors={cols} />
          ))}
        </div>
      </section>

      <section aria-labelledby="styles-char">
        <h2 id="styles-char" className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          What makes a {content.title.toLowerCase()} palette
        </h2>
        <ul className="space-y-2">
          {content.char.map((c, i) => (
            <li key={i} className="flex gap-2 text-sm text-zinc-600 dark:text-zinc-300">
              <span className="text-zinc-400">•</span>
              {c}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function FaqSection({ content }: { content: FamilyContent | StyleContent }) {
  if (!("faqs" in content) || content.faqs.length === 0) return null;
  return (
    <section aria-labelledby="faq-heading" className="mt-10">
      <h2 id="faq-heading" className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        Frequently asked questions
      </h2>
      <div className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
        {content.faqs.map((f) => (
          <div key={f.q} className="p-4">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{f.q}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{f.a}</p>
          </div>
        ))}
      </div>
      <JsonLdBlock content={content} />
    </section>
  );
}

function JsonLdBlock({ content }: { content: FamilyContent | StyleContent }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(content.faqs)) }}
    />
  );
}
