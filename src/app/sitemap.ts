import type { MetadataRoute } from "next";
import {
  getRecentPalettes,
  getTopPaletteIds,
  getAllTagSlugs,
  getAllPublicCollections,
  getAllUsernames,
} from "@/lib/data";
import { SITE_URL } from "@/lib/site";
import { COLOR_BUCKETS } from "@/lib/color";
import { COLOR_FAMILIES, NAMED_COLORS, namedColorSlug } from "@/lib/named-colors";
import { COMBO_SLUGS } from "@/lib/color-combos";
import { STYLE_CONTENT, INDUSTRY_SLUGS, TOOL_CONTENT } from "@/lib/seo-data";
import { VISUAL_PALETTE_CATEGORIES, getPublishedVisualPalettes } from "@/lib/visual-palettes";

const SITEMAP_RECENT_LIMIT = 500;
const SITEMAP_TOP_LIMIT = 200;

// Next.js sitemap serializer interpolates values into XML without escaping.
// Escape bare ampersands so URLs with query params (e.g. Unsplash images) remain valid XML.
function xmlSafeUrl(url: string): string {
  return url.replace(/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-fA-F]+;)/g, "&amp;");
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [recentPalettes, topPalettes, tagSlugs, publicCollections, usernames] =
    await Promise.all([
      getRecentPalettes(SITEMAP_RECENT_LIMIT),
      getTopPaletteIds(SITEMAP_TOP_LIMIT),
      getAllTagSlugs(),
      getAllPublicCollections(),
      getAllUsernames(),
    ]);

  const recentById = new Map(recentPalettes.map((p) => [p.id, p.createdAt]));
  const merged = new Map<number, { id: number; slug: string; createdAt?: Date }>();
  for (const p of recentPalettes) {
    merged.set(p.id, { id: p.id, slug: p.slug, createdAt: p.createdAt });
  }
  for (const p of topPalettes) {
    if (!merged.has(p.id)) merged.set(p.id, { id: p.id, slug: p.slug });
  }

  const palettes: MetadataRoute.Sitemap = [...merged.values()].map((p) => ({
    url: `${SITE_URL}/palette/${p.id}-${p.slug}`,
    ...(recentById.get(p.id) ? { lastModified: recentById.get(p.id) } : {}),
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  const tools: MetadataRoute.Sitemap = Object.keys(TOOL_CONTENT).map((slug) => ({
    url: `${SITE_URL}/${slug}`,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const paletteBrowseSlugs = new Set<string>([
    ...tagSlugs,
    ...COLOR_FAMILIES.map((f) => f.key),
    ...Object.keys(STYLE_CONTENT),
  ]);
  const paletteBrowse: MetadataRoute.Sitemap = [...paletteBrowseSlugs].map((slug) => ({
    url: `${SITE_URL}/palettes/${slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const namedColors: MetadataRoute.Sitemap = NAMED_COLORS.map((c) => ({
    url: `${SITE_URL}/color/${namedColorSlug(c.name)}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const industries: MetadataRoute.Sitemap = INDUSTRY_SLUGS.map((slug) => ({
    url: `${SITE_URL}/color-palettes/${slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const colors: MetadataRoute.Sitemap = COLOR_BUCKETS.map((bucket) => ({
    url: `${SITE_URL}/color/hex/${bucket}`,
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  const colorCombos: MetadataRoute.Sitemap = COMBO_SLUGS.map((combo) => ({
    url: `${SITE_URL}/color-combo/${combo}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const collections: MetadataRoute.Sitemap = publicCollections.map((c) => ({
    url: `${SITE_URL}/collections/${c.ownerUsername}/${c.slug}`,
    lastModified: c.updatedAt,
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  const users: MetadataRoute.Sitemap = usernames.map((username) => ({
    url: `${SITE_URL}/user/${username}`,
    changeFrequency: "weekly",
    priority: 0.4,
  }));

  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "daily", priority: 1.0 },
    { url: `${SITE_URL}/palettes`, changeFrequency: "daily", priority: 1.0 },
    { url: `${SITE_URL}/trending`, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/color-palettes`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/tailwind-colors`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/gradients`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/image-picker`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/image-converter`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/image-recolor`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/collage-maker`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/font-generator`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/create`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/pricing`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/about`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/inspiration`, changeFrequency: "weekly", priority: 0.8 },
  ];

  const inspirationCategories: MetadataRoute.Sitemap = VISUAL_PALETTE_CATEGORIES.map((c) => ({
    url: `${SITE_URL}/inspiration/${c.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const inspirationPalettes: MetadataRoute.Sitemap = getPublishedVisualPalettes().map((p) => ({
    url: `${SITE_URL}/inspiration/palette/${p.slug}`,
    lastModified: new Date(p.updatedAt),
    changeFrequency: "monthly",
    priority: 0.7,
    images: p.images.map((img) => xmlSafeUrl(img.src)),
  }));

  return [
    ...staticPages,
    ...inspirationCategories,
    ...inspirationPalettes,
    ...tools,
    ...paletteBrowse,
    ...namedColors,
    ...industries,
    ...colors,
    ...colorCombos,
    ...collections,
    ...users,
    ...palettes,
  ];
}
