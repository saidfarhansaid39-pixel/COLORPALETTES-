import {
  contrastRatio,
  hexToHsl,
  hexToRgba,
  mixHexes,
  normalizeHex,
  relativeLuminance,
  textContrast,
} from "@/lib/color";

export type PreviewMode = "light" | "dark";

export type WebsitePreviewKey =
  | "saas"
  | "restaurant"
  | "luxury"
  | "ecommerce"
  | "beauty"
  | "portfolio"
  | "agency"
  | "modern-business";

export type BrandingPreviewKey =
  | "brand-kit"
  | "logo"
  | "business-cards"
  | "packaging"
  | "social"
  | "product-label";

export type PreviewTemplate<Key extends string> = {
  key: Key;
  label: string;
  description: string;
};

export const WEBSITE_PREVIEWS: PreviewTemplate<WebsitePreviewKey>[] = [
  {
    key: "saas",
    label: "SaaS",
    description: "Product-led software landing page with dashboard preview",
  },
  {
    key: "restaurant",
    label: "Restaurant",
    description: "Warm hospitality page with menu and reservation call to action",
  },
  {
    key: "luxury",
    label: "Luxury",
    description: "Editorial premium brand layout with generous negative space",
  },
  {
    key: "ecommerce",
    label: "Ecommerce",
    description: "Conversion-focused shop with product cards and promotion bar",
  },
  {
    key: "beauty",
    label: "Beauty",
    description: "Soft skincare landing page with product and ingredient story",
  },
  {
    key: "portfolio",
    label: "Portfolio",
    description: "Creative portfolio with oversized type and project tiles",
  },
  {
    key: "agency",
    label: "Agency",
    description: "Bold studio homepage with services and selected work",
  },
  {
    key: "modern-business",
    label: "Business",
    description: "Clean corporate site with proof points and feature cards",
  },
];

export const BRANDING_PREVIEWS: PreviewTemplate<BrandingPreviewKey>[] = [
  {
    key: "brand-kit",
    label: "Brand kit",
    description: "Identity board with logo, palette and typography",
  },
  {
    key: "logo",
    label: "Logo concepts",
    description: "Three logo directions using the same palette",
  },
  {
    key: "business-cards",
    label: "Business cards",
    description: "Front and back card mockups with contact details",
  },
  {
    key: "packaging",
    label: "Packaging",
    description: "Box and bottle packaging with labels",
  },
  {
    key: "social",
    label: "Social posts",
    description: "Three social graphics for launch, quote and product posts",
  },
  {
    key: "product-label",
    label: "Product label",
    description: "Bottle label with ingredients and product details",
  },
];

const INDUSTRY_TEMPLATE: Record<string, WebsitePreviewKey> = {
  website: "modern-business",
  saas: "saas",
  startup: "saas",
  ecommerce: "ecommerce",
  hotel: "luxury",
  restaurant: "restaurant",
  "real-estate": "modern-business",
  fashion: "luxury",
  beauty: "beauty",
  finance: "modern-business",
  healthcare: "beauty",
  technology: "saas",
  gaming: "agency",
  "luxury-brands": "luxury",
  "coffee-shops": "restaurant",
  "fitness-brands": "agency",
  "portfolio-websites": "portfolio",
  "modern-websites": "modern-business",
};

export function defaultWebsitePreview(industry?: string): WebsitePreviewKey {
  return (industry && INDUSTRY_TEMPLATE[industry]) || "saas";
}

export type PreviewTheme = {
  mode: PreviewMode;
  background: string;
  surface: string;
  surfaceStrong: string;
  text: string;
  muted: string;
  primary: string;
  primaryForeground: string;
  accent: string;
  accentForeground: string;
  border: string;
  soft: string;
  deep: string;
  inverse: string;
  inverseText: string;
  shadow: string;
  vars: Record<string, string>;
};

function safeColors(colors: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const color of colors) {
    const hex = normalizeHex(color);
    if (!hex || seen.has(hex)) continue;
    seen.add(hex);
    out.push(hex);
  }
  return out.length > 0 ? out : ["2563EB", "0F172A", "F8FAFC", "60A5FA"];
}

function hueDistance(a: number, b: number): number {
  const diff = Math.abs(a - b) % 360;
  return diff > 180 ? 360 - diff : diff;
}

function bestTextColor(background: string, candidates: string[]): string {
  let best = candidates[0] ?? "111827";
  let bestRatio = contrastRatio(best, background);
  for (const candidate of candidates.slice(1)) {
    const ratio = contrastRatio(candidate, background);
    if (ratio > bestRatio) {
      best = candidate;
      bestRatio = ratio;
    }
  }
  if (bestRatio >= 4.5) return best;
  return relativeLuminance(background) > 0.42 ? "111827" : "F8FAFC";
}

/**
 * Assigns palette colors to realistic interface roles. The palette's own
 * colors are used for the key brand surfaces; tints and shades are only used
 * when a palette lacks a usable light or dark neutral.
 */
export function buildPreviewTheme(colors: string[], mode: PreviewMode): PreviewTheme {
  const hexes = safeColors(colors);
  const parsed = hexes
    .map((hex) => ({ hex, hsl: hexToHsl(hex), luminance: relativeLuminance(hex) }))
    .filter((entry): entry is { hex: string; hsl: NonNullable<ReturnType<typeof hexToHsl>>; luminance: number } => Boolean(entry.hsl));

  const byLuminance = [...parsed].sort((a, b) => b.luminance - a.luminance);
  const lightest = byLuminance[0]?.hex ?? "F8FAFC";
  const darkest = byLuminance[byLuminance.length - 1]?.hex ?? "0F172A";

  const saturated = [...parsed]
    .filter((entry) => entry.hsl.s >= 20)
    .sort((a, b) => b.hsl.s - a.hsl.s || b.hsl.l - a.hsl.l);
  const primaryEntry = saturated[0] ?? parsed[0];
  const primary = primaryEntry?.hex ?? "2563EB";
  const accentEntry =
    saturated.find(
      (entry) =>
        entry.hex !== primary &&
        (hueDistance(entry.hsl.h, primaryEntry?.hsl.h ?? 220) > 25 ||
          Math.abs(entry.hsl.l - (primaryEntry?.hsl.l ?? 50)) > 20),
    ) ?? saturated.find((entry) => entry.hex !== primary) ?? primaryEntry;
  const accent = accentEntry?.hex ?? primary;

  const lightHsl = hexToHsl(lightest);
  const darkHsl = hexToHsl(darkest);

  const background =
    mode === "light"
      ? lightHsl && lightHsl.l >= 86
        ? lightest
        : mixHexes(lightest, "FFFFFF", 0.62)
      : darkHsl && darkHsl.l <= 20
        ? darkest
        : mixHexes(darkest, "000000", 0.4);

  const surface =
    mode === "light"
      ? lightHsl && lightHsl.l >= 94
        ? mixHexes(lightest, "FFFFFF", 0.22)
        : mixHexes(lightest, "FFFFFF", 0.72)
      : mixHexes(darkest, "FFFFFF", 0.075);

  const surfaceStrong =
    mode === "light"
      ? mixHexes(lightest, "FFFFFF", 0.42)
      : mixHexes(darkest, "FFFFFF", 0.14);

  const textCandidates = [...parsed]
    .sort((a, b) => contrastRatio(b.hex, background) - contrastRatio(a.hex, background))
    .map((entry) => entry.hex);
  const text = bestTextColor(background, textCandidates);

  const mutedCandidate =
    textCandidates.find(
      (candidate) =>
        candidate !== text &&
        contrastRatio(candidate, background) >= 3 &&
        contrastRatio(candidate, surface) >= 2.4,
    ) ?? mixHexes(text, background, 0.38);
  const muted = mutedCandidate;

  const border = hexToRgba(text, mode === "light" ? 0.12 : 0.2) ?? text;
  const soft = mode === "light" ? mixHexes(primary, "FFFFFF", 0.86) : mixHexes(primary, "000000", 0.68);
  const deep = mode === "light" ? mixHexes(primary, "000000", 0.38) : mixHexes(primary, "FFFFFF", 0.22);
  const inverse = mode === "light" ? darkest : lightest;
  const inverseText = bestTextColor(inverse, textCandidates);

  return {
    mode,
    background,
    surface,
    surfaceStrong,
    text,
    muted,
    primary,
    primaryForeground: textContrast(primary),
    accent,
    accentForeground: textContrast(accent),
    border,
    soft,
    deep,
    inverse,
    inverseText,
    shadow:
      mode === "light"
        ? "0 24px 60px rgba(15, 23, 42, 0.16), 0 2px 8px rgba(15, 23, 42, 0.08)"
        : "0 24px 60px rgba(0, 0, 0, 0.5), 0 2px 8px rgba(0, 0, 0, 0.28)",
    vars: {
      "--pv-bg": background,
      "--pv-surface": surface,
      "--pv-surface-strong": surfaceStrong,
      "--pv-text": text,
      "--pv-muted": muted,
      "--pv-primary": primary,
      "--pv-primary-fg": textContrast(primary),
      "--pv-accent": accent,
      "--pv-accent-fg": textContrast(accent),
      "--pv-border": border,
      "--pv-soft": soft,
      "--pv-deep": deep,
      "--pv-inverse": inverse,
      "--pv-inverse-text": inverseText,
    },
  };
}
