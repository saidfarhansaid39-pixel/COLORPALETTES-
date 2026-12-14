import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";
import type { PaletteDTO, TagDTO } from "@/lib/data";
import { asDate } from "@/lib/dates";

export function buildTagIntro(tag: TagDTO): string {
  const title = tag.name;
  return `${title} color palettes are some of the most searched color combinations on Color Palettes. This curated collection of ${title} palettes includes hand-picked hex codes, CSS values and RGB swatches for UI design, branding, illustration and web projects. Explore ${title} color schemes that range from bold statements to subtle accents, and copy any palette with one click — or save your favorites for later.`;
}

export function tagMetadata(tag: TagDTO): Metadata {
  const primaryKeyword = tag.name.toLowerCase();
  const secondaryKeywords = ["color palettes", "hex codes", "color schemes", "ui design"];
  const title = `${tag.name} Color Palettes — Curated ${tag.name} Hex Code Combinations`;
  const description = `Browse ${tag.paletteCount} curated ${primaryKeyword} color palettes with hex, RGB and CSS codes. Find the perfect ${primaryKeyword} color scheme for your next design project. ${secondaryKeywords.join(', ')}. Explore hand-picked ${primaryKeyword} hex code combinations for UI design, branding, illustration and web projects.`;
  const url = `${SITE_URL}/palettes/${tag.slug}`;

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
      tags: [tag.name, "color palette", "hex codes", "design"],
      images: [
        {
          url: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${tag.name} color palettes collection`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/opengraph-image`],
    },
  };
}

export function paletteMetadata(palette: PaletteDTO): Metadata {
  const hexes = palette.colors.map((c) => `#${c}`).join(", ");
  const primaryKeyword = palette.tags?.[0]?.name.toLowerCase() ?? "color palette";
  const title = `${palette.name} Color Palette — Hex, RGB — CSS Codes`;
  const description = `Discover the "${palette.name} — color palette: ${hexes}. Browse hex, RGB, HSL and CMYK values, download as PNG or SVG, and copy CSS code for your design projects. ${primaryKeyword} color schemes for UI design, branding, illustration and web projects.`;
  const url = `${SITE_URL}/palette/${palette.id}-${palette.slug}`;
  const ogImage = `${url}/opengraph-image`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${palette.name} Color Palette`,
      description,
      url,
      siteName: SITE_NAME,
      type: "article",
      publishedTime: asDate(palette.createdAt).toISOString(),
      modifiedTime: asDate(palette.createdAt).toISOString(),
      authors: palette.creatorUsername ? [palette.creatorUsername] : undefined,
      tags: palette.tags.map((t) => t.name),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${palette.name} color palette: ${hexes}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${palette.name} Color Palette`,
      description,
      images: [ogImage],
    },
  };
}

export function paletteJsonLd(palette: PaletteDTO) {
  const hexes = palette.colors.map((c) => `#${c}`);
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${palette.name} Color Palette`,
    url: `${SITE_URL}/palette/${palette.id}-${palette.slug}`,
    description: `A color palette with the hex codes ${hexes.join(", ")}.`,
    creator: palette.creatorUsername
      ? { "@type": "Person", name: palette.creatorUsername }
      : undefined,
    datePublished: asDate(palette.createdAt).toISOString(),
    keywords: palette.tags.map((t) => t.name).join(", "),
  };
}

export function breadcrumbJsonLd(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };
}

export function homeMetadata(): Metadata {
  return {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    alternates: { canonical: SITE_URL },
    openGraph: {
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
      images: [`${SITE_URL}/opengraph-image`],
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      images: [`${SITE_URL}/opengraph-image`],
    },
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    inLanguage: "en",
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    logo: `${SITE_URL}/opengraph-image`,
  };
}

export function tagCollectionJsonLd(tag: TagDTO) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${tag.name} Color Palettes`,
    description: `Curated ${tag.name} color palettes with hex codes, RGB values and CSS snippets — ${tag.paletteCount} palettes to browse and copy.`,
    url: `${SITE_URL}/palettes/${tag.slug}`,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
  };
}

export function tagFaqs(tag: TagDTO): { q: string; a: string }[] {
  const name = tag.name;
  return [
    {
      q: `What are ${name} color palettes?`,
      a: `${name} color palettes are curated collections of ${name.toLowerCase()} color schemes with hex codes, RGB values and CSS snippets. Color Palettes currently lists ${tag.paletteCount} published ${name} palettes, hand-picked for UI design, branding, illustration and web projects.`,
    },
    {
      q: `How do I use ${name} colors in web design?`,
      a: `Copy any ${name} palette from the feed, export it as CSS variables or Tailwind configuration, or download it as PNG or SVG. Most ${name} palettes include one primary color, supporting accents and a neutral background so they work as a complete UI system.`,
    },
    {
      q: `What colors go well with ${name}?`,
      a: `The best companions for ${name} palettes depend on the mood you want — check the swatches and matching palettes shown on this page, or use the color mixer to blend ${name.toLowerCase()} colors with your own brand colors.`,
    },
  ];
}

export function toolMetadata(tool: {
  slug: string;
  title: string;
  description: string;
}): Metadata {
  const url = `${SITE_URL}/${tool.slug}`;
  const title = `${tool.title} — Free Online Color Tool`;
  return {
    title,
    description: tool.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: tool.description,
      url,
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630, alt: tool.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: tool.description,
      images: [`${SITE_URL}/opengraph-image`],
    },
  };
}

export function webApplicationJsonLd(tool: {
  slug: string;
  title: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": ["WebApplication", "SoftwareApplication"],
    name: tool.title,
    url: `${SITE_URL}/${tool.slug}`,
    description: tool.description,
    applicationCategory: "DesignApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function itemListJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: `${SITE_URL}${item.url}`,
    })),
  };
}

export function collectionPageJsonLd(data: {
  name: string;
  description: string;
  url: string;
  items: { name: string; url: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: data.name,
    description: data.description,
    url: `${SITE_URL}${data.url}`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: data.items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: `${SITE_URL}${item.url}`,
      })),
    },
  };
}

export function howToJsonLd(data: {
  name: string;
  description: string;
  steps: string[];
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: data.name,
    description: data.description,
    url: `${SITE_URL}${data.url}`,
    step: data.steps.map((text, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      text,
    })),
  };
}

export function siteNavigationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SiteNavigationElement",
    name: "Main Navigation",
    url: SITE_URL,
    hasPart: [
      { "@type": "SiteNavigationElement", name: "Color Palette Generator", url: `${SITE_URL}/color-palette-generator` },
      { "@type": "SiteNavigationElement", name: "Explore Palettes", url: `${SITE_URL}/palettes` },
      { "@type": "SiteNavigationElement", name: "Trending Colors", url: `${SITE_URL}/trending` },
      { "@type": "SiteNavigationElement", name: "Create a Palette", url: `${SITE_URL}/create` },
      { "@type": "SiteNavigationElement", name: "Color Picker", url: `${SITE_URL}/color-picker` },
      { "@type": "SiteNavigationElement", name: "Color Converter", url: `${SITE_URL}/color-converter` },
      { "@type": "SiteNavigationElement", name: "Color Contrast Checker", url: `${SITE_URL}/color-contrast-checker` },
      { "@type": "SiteNavigationElement", name: "Gradient Generator", url: `${SITE_URL}/gradient-generator` },
      { "@type": "SiteNavigationElement", name: "Industry Color Palettes", url: `${SITE_URL}/color-palettes` },
    ],
  };
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function webPageJsonLd({ url, name, description, datePublished, dateModified }: {
  url: string; name: string; description: string; datePublished: string; dateModified: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url,
    name,
    description,
    datePublished,
    dateModified,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}
