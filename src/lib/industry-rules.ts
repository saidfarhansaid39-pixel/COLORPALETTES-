import type { WebsitePreviewKey } from "@/lib/design-previews";

export type IndustryPaletteRule = {
  tags: string[];
  families: string[];
  buckets: string[];
  minColorCount: number;
  maxColorCount: number;
  template: WebsitePreviewKey;
  related: string[];
};

/**
 * Industry relevance is intentionally rule-based. It reuses the palette
 * library's existing tags and color-family metadata instead of duplicating
 * hundreds of thousands of palettes into a second taxonomy table.
 */
export const INDUSTRY_PALETTE_RULES: Record<string, IndustryPaletteRule> = {
  website: {
    tags: ["modern", "minimal", "corporate", "cool", "neutral"],
    families: ["blue", "navy", "grey", "white", "black"],
    buckets: ["blue", "grey", "black"],
    minColorCount: 4,
    maxColorCount: 6,
    template: "modern-business",
    related: ["saas", "modern-websites", "portfolio-websites", "technology"],
  },
  saas: {
    tags: ["modern", "corporate", "cool", "ocean", "minimal"],
    families: ["blue", "teal", "navy", "purple", "white"],
    buckets: ["blue", "purple", "grey"],
    minColorCount: 4,
    maxColorCount: 6,
    template: "saas",
    related: ["startup", "technology", "modern-websites", "website"],
  },
  startup: {
    tags: ["modern", "vibrant", "cool", "bright", "minimal"],
    families: ["blue", "purple", "teal", "orange", "pink"],
    buckets: ["blue", "purple", "orange"],
    minColorCount: 4,
    maxColorCount: 6,
    template: "saas",
    related: ["saas", "technology", "ecommerce", "modern-websites"],
  },
  ecommerce: {
    tags: ["vibrant", "bright", "modern", "warm", "retro"],
    families: ["red", "orange", "yellow", "pink", "gold"],
    buckets: ["red", "orange", "yellow", "pink"],
    minColorCount: 4,
    maxColorCount: 6,
    template: "ecommerce",
    related: ["fashion", "beauty", "startup", "website"],
  },
  hotel: {
    tags: ["luxury", "warm", "neutral", "earthy", "minimal"],
    families: ["beige", "gold", "brown", "navy", "white"],
    buckets: ["brown", "orange", "grey"],
    minColorCount: 4,
    maxColorCount: 6,
    template: "luxury",
    related: ["restaurant", "luxury-brands", "real-estate", "fashion"],
  },
  restaurant: {
    tags: ["food", "warm", "earthy", "sunset", "retro"],
    families: ["red", "orange", "gold", "brown", "beige"],
    buckets: ["red", "orange", "yellow", "brown"],
    minColorCount: 4,
    maxColorCount: 6,
    template: "restaurant",
    related: ["coffee-shops", "hotel", "beauty", "ecommerce"],
  },
  "real-estate": {
    tags: ["corporate", "luxury", "neutral", "minimal", "cool"],
    families: ["navy", "grey", "beige", "green", "white"],
    buckets: ["blue", "grey", "brown", "green"],
    minColorCount: 4,
    maxColorCount: 6,
    template: "modern-business",
    related: ["finance", "hotel", "website", "luxury-brands"],
  },
  fashion: {
    tags: ["minimal", "luxury", "modern", "neutral", "dark"],
    families: ["black", "white", "beige", "pink", "grey"],
    buckets: ["black", "white", "pink", "grey"],
    minColorCount: 4,
    maxColorCount: 6,
    template: "luxury",
    related: ["luxury-brands", "beauty", "ecommerce", "portfolio-websites"],
  },
  beauty: {
    tags: ["soft", "romantic", "skin", "light", "pastel"],
    families: ["pink", "beige", "white", "red", "orange"],
    buckets: ["pink", "red", "white", "orange"],
    minColorCount: 4,
    maxColorCount: 6,
    template: "beauty",
    related: ["fashion", "healthcare", "ecommerce", "luxury-brands"],
  },
  finance: {
    tags: ["corporate", "cool", "neutral", "minimal", "modern"],
    families: ["blue", "navy", "green", "grey", "white"],
    buckets: ["blue", "green", "grey"],
    minColorCount: 4,
    maxColorCount: 6,
    template: "modern-business",
    related: ["real-estate", "technology", "healthcare", "website"],
  },
  healthcare: {
    tags: ["soft", "cool", "light", "neutral", "minimal"],
    families: ["blue", "teal", "green", "white", "grey"],
    buckets: ["blue", "green", "white", "grey"],
    minColorCount: 4,
    maxColorCount: 6,
    template: "beauty",
    related: ["finance", "beauty", "technology", "website"],
  },
  technology: {
    tags: ["modern", "cool", "neon", "space", "dark"],
    families: ["blue", "purple", "teal", "black", "navy"],
    buckets: ["blue", "purple", "black"],
    minColorCount: 4,
    maxColorCount: 6,
    template: "saas",
    related: ["saas", "gaming", "startup", "modern-websites"],
  },
  gaming: {
    tags: ["neon", "dark", "vibrant", "space", "bright"],
    families: ["purple", "pink", "black", "blue", "magenta"],
    buckets: ["purple", "pink", "black"],
    minColorCount: 4,
    maxColorCount: 6,
    template: "agency",
    related: ["technology", "startup", "fitness-brands", "modern-websites"],
  },
  "luxury-brands": {
    tags: ["luxury", "dark", "minimal", "neutral", "vintage"],
    families: ["black", "gold", "beige", "navy", "white"],
    buckets: ["black", "brown", "yellow", "grey"],
    minColorCount: 4,
    maxColorCount: 6,
    template: "luxury",
    related: ["fashion", "hotel", "portfolio-websites", "beauty"],
  },
  "coffee-shops": {
    tags: ["food", "earthy", "warm", "nature", "retro"],
    families: ["brown", "orange", "beige", "gold", "green"],
    buckets: ["brown", "orange", "yellow", "green"],
    minColorCount: 4,
    maxColorCount: 6,
    template: "restaurant",
    related: ["restaurant", "hotel", "website", "ecommerce"],
  },
  "fitness-brands": {
    tags: ["bright", "vibrant", "dark", "neon", "cool"],
    families: ["green", "orange", "red", "black", "blue"],
    buckets: ["green", "orange", "red", "black"],
    minColorCount: 4,
    maxColorCount: 6,
    template: "agency",
    related: ["gaming", "technology", "ecommerce", "startup"],
  },
  "portfolio-websites": {
    tags: ["minimal", "modern", "neutral", "light", "dark"],
    families: ["black", "white", "grey", "beige", "purple"],
    buckets: ["black", "white", "grey", "purple"],
    minColorCount: 4,
    maxColorCount: 6,
    template: "portfolio",
    related: ["agency", "website", "fashion", "luxury-brands"],
  },
  "modern-websites": {
    tags: ["modern", "minimal", "cool", "neutral", "light"],
    families: ["grey", "white", "blue", "black", "teal"],
    buckets: ["grey", "white", "blue", "black"],
    minColorCount: 4,
    maxColorCount: 6,
    template: "modern-business",
    related: ["website", "saas", "portfolio-websites", "technology"],
  },
};

export function industryRule(slug: string): IndustryPaletteRule | null {
  return INDUSTRY_PALETTE_RULES[slug] ?? null;
}

export function relatedIndustries(slug: string): string[] {
  return (INDUSTRY_PALETTE_RULES[slug]?.related ?? []).filter((item) => item !== slug);
}
