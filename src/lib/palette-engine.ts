import {
  hslToHex,
  hexToHsl,
  harmonize,
  normalizeHex,
  colorDistance,
  labToRgb,
  hexToLab,
} from "@/lib/color";
import type { HarmonyType } from "@/lib/color";

export type PaletteMode =
  | "random"
  | HarmonyType
  | "neutral"
  | "pastel"
  | "dark"
  | "vibrant"
  | "luxury"
  | "minimalist"
  | "modern"
  | "harmonious"
  | "neon"
  | "earth"
  | "vintage";

export const PALETTE_MODES: { key: PaletteMode; label: string; hint?: string }[] = [
  { key: "random", label: "Random", hint: "Anything goes" },
  { key: "harmonious", label: "Harmonious", hint: "Naturally balanced" },
  { key: "monochromatic", label: "Monochromatic", hint: "One hue, many shades" },
  { key: "complementary", label: "Complementary", hint: "Opposite hues" },
  { key: "analogous", label: "Analogous", hint: "Neighbouring hues" },
  { key: "triadic", label: "Triadic", hint: "Three-way balance" },
  { key: "split-complementary", label: "Split Complementary", hint: "A softer contrast" },
  { key: "tetradic", label: "Tetradic", hint: "Rectangular harmony" },
  { key: "pastel", label: "Pastel", hint: "Soft and airy" },
  { key: "neon", label: "Neon", hint: "Electric saturation" },
  { key: "earth", label: "Earth", hint: "Warm natural tones" },
  { key: "vintage", label: "Vintage", hint: "Muted nostalgia" },
  { key: "minimalist", label: "Minimal", hint: "Restrained palettes" },
  { key: "luxury", label: "Luxury", hint: "High-end refinement" },
  { key: "neutral", label: "Neutral", hint: "Understated greys" },
  { key: "dark", label: "Dark", hint: "Deep and moody" },
  { key: "vibrant", label: "Vibrant", hint: "Bold saturation" },
  { key: "modern", label: "Modern", hint: "Clean contemporary" },
];

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const PALETTE_COUNTS = [3, 4, 5, 6, 8];

export function generatePalette({
  mode = "random",
  count = 5,
  base,
  seed = Math.floor(Math.random() * 1e9),
}: {
  mode?: PaletteMode;
  count?: number;
  base?: string;
  seed?: number;
}): string[] {
  const rnd = mulberry32(seed);
  const n = Math.max(2, Math.min(8, Math.round(count)));
  const normalizedBase = base && normalizeHex(base) ? normalizeHex(base)! : undefined;
  const baseHue = normalizedBase
    ? (hexToHsl(normalizedBase)?.h ?? rnd() * 360)
    : rnd() * 360;
  const baseSat = normalizedBase
    ? (hexToHsl(normalizedBase)?.s ?? 55 + rnd() * 35)
    : 55 + rnd() * 35;
  const baseLight = normalizedBase
    ? (hexToHsl(normalizedBase)?.l ?? 45 + rnd() * 25)
    : 45 + rnd() * 25;

  const jitter = (h: number, amt: number) =>
    (h + ((rnd() * 2 - 1) * amt + 360)) % 360;
  const clamp = (v: number, lo: number, hi: number) =>
    Math.max(lo, Math.min(hi, v));

  let raw: string[];

  switch (mode) {
    case "monochromatic":
    case "complementary":
    case "analogous":
    case "triadic":
    case "tetradic":
    case "split-complementary": {
      const colors = harmonize(normalizedBase ?? hslToHex(baseHue, baseSat, baseLight), mode, n);
      raw = colors.map((c) => {
        const hsl = hexToHsl(c);
        if (!hsl) return c;
        return hslToHex(
          hsl.h,
          clamp(hsl.s + (rnd() * 8 - 4), 0, 100),
          clamp(hsl.l + (rnd() * 8 - 4), 0, 100),
        );
      });
      break;
    }

    case "neutral": {
      const warm = rnd() > 0.5;
      const hBase = warm ? 35 : 220;
      const ls = [96, 88, 76, 55, 30, 15, 8].slice(0, n);
      raw = ls.map((l, i) => {
        const s = l > 85 ? 6 + rnd() * 6 : 8 + rnd() * 10;
        return hslToHex(jitter(hBase, 12), s, l + (i % 2 ? -2 : 2));
      });
      break;
    }

    case "pastel": {
      const offsets = [0, 18, -18, 40, -40, 75].slice(0, n);
      raw = offsets.map((o) =>
        hslToHex(
          jitter(baseHue + o, 10),
          clamp(baseSat * 0.7 + 8 + rnd() * 8, 30, 60),
          82 + rnd() * 7,
        ),
      );
      break;
    }

    case "dark": {
      const offsets = [0, 160, 40, 250, 90].slice(0, n);
      raw = offsets.map((o) =>
        hslToHex(
          jitter(baseHue + o, 15),
          clamp(baseSat + rnd() * 15, 50, 85),
          20 + rnd() * 16,
        ),
      );
      break;
    }

    case "vibrant": {
      const offsets = [0, 30, 150, 240, 300, 60].slice(0, n);
      raw = offsets.map((o) =>
        hslToHex(
          jitter(baseHue + o, 8),
          clamp(80 + rnd() * 15, 80, 98),
          48 + rnd() * 14,
        ),
      );
      break;
    }

    case "luxury": {
      const deeps = [baseHue, baseHue + 160, baseHue + 45, baseHue + 300];
      const out = deeps.map((h) =>
        hslToHex(jitter(h, 8), clamp(baseSat * 0.8 + 10, 55, 75), 28 + rnd() * 15),
      );
      out.push(hslToHex(jitter(45, 8), 70 + rnd() * 10, 52 + rnd() * 10));
      while (out.length < n) out.push(hslToHex(jitter(baseHue + 80, 10), 50, 35));
      raw = out.slice(0, n);
      break;
    }

    case "minimalist": {
      const neutrals = [97, 92, 88, 55, 30, 12].slice(0, n - 1);
      const out = neutrals.map((l) =>
        hslToHex(jitter(40, 20), 4 + rnd() * 6, l),
      );
      out.push(hslToHex(baseHue, clamp(baseSat, 60, 90), 50 + rnd() * 15));
      raw = out.slice(0, n);
      break;
    }

    case "modern": {
      const primary = hslToHex(baseHue, clamp(baseSat, 70, 90), 55 + rnd() * 12);
      const dark = hslToHex(jitter(240, 20), 25 + rnd() * 15, 14 + rnd() * 8);
      const offWhite = hslToHex(40, 10, 97);
      const accent = hslToHex(baseHue + 150, clamp(baseSat, 70, 90), 55 + rnd() * 12);
      const mid = hslToHex(jitter(40, 20), 8, 80);
      const set = [primary, dark, offWhite, accent, mid];
      while (set.length < n) set.push(hslToHex(jitter(baseHue + 30, 60), 50, 60));
      raw = set.slice(0, n);
      break;
    }

    case "harmonious": {
      const offsets = [0, 14, -12, 28, -26, 45].slice(0, n);
      raw = offsets.map((o, i) =>
        hslToHex(
          jitter(baseHue + o, 8),
          clamp(baseSat * (0.85 + rnd() * 0.2), 35, 85),
          clamp(baseLight + (i % 2 ? -6 : 6) + (rnd() * 10 - 5), 25, 80),
        ),
      );
      break;
    }

    case "neon": {
      const offsets = [0, 60, 180, 250, 300, 330].slice(0, n);
      raw = offsets.map((o) =>
        hslToHex(
          jitter(baseHue + o, 5),
          clamp(90 + rnd() * 9, 90, 100),
          clamp(50 + rnd() * 20, 45, 72),
        ),
      );
      break;
    }

    case "earth": {
      const warmHue = 15 + rnd() * 35;
      const offsets = [0, 30, -25, 55, 90, -50].slice(0, n);
      raw = offsets.map((o, i) =>
        hslToHex(
          jitter(warmHue + o, 12),
          clamp(25 + rnd() * 25 + (i % 2 ? 6 : 0), 20, 55),
          clamp(38 + (i % 2 ? 18 : 0) + rnd() * 12, 28, 70),
        ),
      );
      break;
    }

    case "vintage": {
      const offsets = [0, 40, -35, 80, -60, 130].slice(0, n);
      raw = offsets.map((o, i) =>
        hslToHex(
          jitter(baseHue + o, 14),
          clamp(baseSat * 0.45 + rnd() * 12, 18, 42),
          clamp(48 + (i % 2 ? 12 : -6) + rnd() * 10, 32, 74),
        ),
      );
      break;
    }

    case "random":
    default: {
      const styles: Exclude<PaletteMode, "random">[] = [
        "monochromatic",
        "complementary",
        "analogous",
        "triadic",
        "split-complementary",
        "neutral",
        "pastel",
        "dark",
        "vibrant",
        "modern",
        "harmonious",
        "neon",
        "earth",
        "vintage",
      ];
      const style = styles[Math.floor(rnd() * styles.length)];
      return generatePalette({
        mode: style,
        count: n,
        base: normalizedBase ?? hslToHex(rnd() * 360, 60 + rnd() * 30, 50),
        seed: seed + 1,
      });
    }
  }

  const corrected = spreadLightness(raw);
  return ensureMinDistance(corrected, 12);
}

export function generateSimilar(
  baseColors: string[],
  variations = 4,
  seed = Math.floor(Math.random() * 1e9),
): string[][] {
  return Array.from({ length: variations }, (_, v) => {
    const rnd = mulberry32(seed + v * 101);
    const raw = baseColors.map((c, i) => {
      const hsl = hexToHsl(c);
      if (!hsl) return c;
      const shift = i % 2 === 0 ? 1 : -1;
      return hslToHex(
        (hsl.h + (rnd() * 24 - 12) + 360) % 360,
        Math.max(8, Math.min(100, hsl.s + (rnd() * 16 - 8))),
        Math.max(8, Math.min(96, hsl.l + shift * (2 + rnd() * 7))),
      );
    });
    return ensureMinDistance(raw, 10);
  });
}

function ensureMinDistance(colors: string[], minDelta: number): string[] {
  const result = [...colors];
  for (let attempts = 0; attempts < 20; attempts++) {
    let allGood = true;
    for (let i = 0; i < result.length - 1; i++) {
      const d = colorDistance(result[i], result[i + 1]);
      if (d < minDelta) {
        allGood = false;
        const hsl = hexToHsl(result[i + 1]);
        if (hsl) {
          const shift = i % 2 === 0 ? 8 : -8;
          result[i + 1] = hslToHex(
            (hsl.h + 15 + 360) % 360,
            Math.max(15, Math.min(95, hsl.s + shift)),
            Math.max(12, Math.min(88, hsl.l + shift)),
          );
        }
      }
    }
    if (allGood) break;
  }
  return result;
}

function spreadLightness(colors: string[]): string[] {
  if (colors.length < 3) return colors;
  const labs = colors
    .map((c) => ({ hex: c, lab: hexToLab(c) }))
    .filter((x): x is { hex: string; lab: { L: number; a: number; b: number } } => x.lab !== null);
  if (labs.length < 3) return colors;

  const Ls = labs.map((x) => x.lab.L);
  const sorted = [...Ls].sort((a, b) => a - b);
  const minL = sorted[0];
  const maxL = sorted[sorted.length - 1];
  const range = maxL - minL;

  if (range < 25) {
    const step = 70 / (colors.length + 1);
    return labs.map((x, i) => {
      const targetL = 15 + step * (i + 1);
      const newLab = { ...x.lab, L: Math.max(10, Math.min(95, targetL)) };
      return labToRgb(newLab.L, newLab.a, newLab.b);
    });
  }

  return colors;
}

export function generatePaletteSet(
  mode: PaletteMode,
  count: number,
  baseHueStart: number,
): string[][] {
  return Array.from({ length: count }, (_, i) =>
    generatePalette({
      mode,
      count: 5,
      seed: 9000 + baseHueStart * 1000 + i * 37,
      base: hslToHex((baseHueStart + i * 47) % 360, 65, 55),
    }),
  );
}
