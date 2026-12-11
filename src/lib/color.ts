import { NAMED_COLORS, namedColorByHex } from "@/lib/named-colors";

export const COLOR_BUCKETS = [
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "purple",
  "pink",
  "brown",
  "black",
  "grey",
  "white",
] as const;

export type ColorBucket = (typeof COLOR_BUCKETS)[number];

export const COLOR_BUCKET_COLORS: Record<ColorBucket, string> = {
  red: "EF4444",
  orange: "F59E0B",
  yellow: "EAB308",
  green: "22C55E",
  blue: "3B82F6",
  purple: "A855F7",
  pink: "EC4899",
  brown: "92400E",
  black: "171717",
  grey: "9CA3AF",
  white: "F9FAFB",
};

const HEX_RE = /^#?([0-9a-fA-F]{6})$/;

export function normalizeHex(input: string): string | null {
  const match = input.trim().replace(/#/g, "").match(HEX_RE);
  if (!match) return null;
  return match[1].toUpperCase();
}

export function hexToRgb(hex: string) {
  const h = normalizeHex(hex);
  if (!h) return null;
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
  };
}

export function hexToHsl(hex: string) {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hexToCmyk(hex: string) {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;
  const k = 1 - Math.max(r, g, b);
  if (k === 1) return { c: 0, m: 0, y: 0, k: 100 };
  const c = (1 - r - k) / (1 - k);
  const m = (1 - g - k) / (1 - k);
  const y = (1 - b - k) / (1 - k);
  return {
    c: Math.round(c * 100),
    m: Math.round(m * 100),
    y: Math.round(y * 100),
    k: Math.round(k * 100),
  };
}

export function hexToHsv(hex: string) {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }
  const s = max === 0 ? 0 : d / max;
  return { h: Math.round(h * 360), s: Math.round(s * 100), v: Math.round(max * 100) };
}

export function rgbToHsv(r: number, g: number, b: number) {
  const rr = r / 255;
  const gg = g / 255;
  const bb = b / 255;
  const max = Math.max(rr, gg, bb);
  const min = Math.min(rr, gg, bb);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === rr) h = ((gg - bb) / d + (gg < bb ? 6 : 0)) / 6;
    else if (max === gg) h = ((bb - rr) / d + 2) / 6;
    else h = ((rr - gg) / d + 4) / 6;
  }
  return { h: Math.round(h * 360), s: Math.round((max === 0 ? 0 : d / max) * 100), v: Math.round(max * 100) };
}

export function hsvToRgb(h: number, s: number, v: number) {
  const hh = ((h % 360) + 360) % 360;
  const sNorm = Math.max(0, Math.min(100, s)) / 100;
  const vNorm = Math.max(0, Math.min(100, v)) / 100;
  const c = vNorm * sNorm;
  const x = c * (1 - Math.abs(((hh / 60) % 2) - 1));
  const m = vNorm - c;
  let r = 0;
  let g = 0;
  let b = 0;
  if (hh < 60) [r, g, b] = [c, x, 0];
  else if (hh < 120) [r, g, b] = [x, c, 0];
  else if (hh < 180) [r, g, b] = [0, c, x];
  else if (hh < 240) [r, g, b] = [0, x, c];
  else if (hh < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return {
    r: Math.round((r + m) * 255),
    g: Math.round((g + m) * 255),
    b: Math.round((b + m) * 255),
  };
}

export function rgbToHex(r: number, g: number, b: number): string {
  const to = (v: number) =>
    Math.max(0, Math.min(255, Math.round(v)))
      .toString(16)
      .padStart(2, "0")
      .toUpperCase();
  return `${to(r)}${to(g)}${to(b)}`;
}

export function hslToHex(h: number, s: number, l: number): string {
  const hh = ((h % 360) + 360) % 360;
  const sNorm = Math.max(0, Math.min(100, s)) / 100;
  const lNorm = Math.max(0, Math.min(100, l)) / 100;
  const c = (1 - Math.abs(2 * lNorm - 1)) * sNorm;
  const x = c * (1 - Math.abs(((hh / 60) % 2) - 1));
  const m = lNorm - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (hh < 60) [r, g, b] = [c, x, 0];
  else if (hh < 120) [r, g, b] = [x, c, 0];
  else if (hh < 180) [r, g, b] = [0, c, x];
  else if (hh < 240) [r, g, b] = [0, x, c];
  else if (hh < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return rgbToHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
}

export function hslToRgb(h: number, s: number, l: number) {
  return hexToRgb(hslToHex(h, s, l));
}

export function rgbToHsl(r: number, g: number, b: number) {
  return hexToHsl(rgbToHex(r, g, b));
}

export function cmykToHex(c: number, m: number, y: number, k: number) {
  const cc = Math.max(0, Math.min(100, c)) / 100;
  const mm = Math.max(0, Math.min(100, m)) / 100;
  const yy = Math.max(0, Math.min(100, y)) / 100;
  const kk = Math.max(0, Math.min(100, k)) / 100;
  const r = Math.round(255 * (1 - cc) * (1 - kk));
  const g = Math.round(255 * (1 - mm) * (1 - kk));
  const b = Math.round(255 * (1 - yy) * (1 - kk));
  return rgbToHex(r, g, b);
}

export function hexToRgba(hex: string, alpha: number) {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${Math.max(0, Math.min(1, alpha))})`;
}

function sRgbToLinear(v: number): number {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

export function rgbToLab(r: number, g: number, b: number) {
  const rl = sRgbToLinear(r);
  const gl = sRgbToLinear(g);
  const bl = sRgbToLinear(b);
  const x = (rl * 0.4124 + gl * 0.3576 + bl * 0.1805) / 0.95047;
  const y = (rl * 0.2126 + gl * 0.7152 + bl * 0.0722) / 1.0;
  const z = (rl * 0.0193 + gl * 0.1192 + bl * 0.9505) / 1.08883;
  const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const fx = f(x);
  const fy = f(y);
  const fz = f(z);
  return { L: 116 * fy - 16, a: 500 * (fx - fy), b: 200 * (fy - fz) };
}

export function labToRgb(L: number, a: number, b: number) {
  const fy = (L + 16) / 116;
  const fx = fy + a / 500;
  const fz = fy - b / 200;
  const f1 = (t: number) => {
    const t3 = t * t * t;
    return t3 > 0.008856 ? t3 : (t - 16 / 116) / 7.787;
  };
  const x = 0.95047 * f1(fx);
  const y = 1.0 * f1(fy);
  const z = 1.08883 * f1(fz);
  const r = x * 3.2406 + y * -1.5372 + z * -0.4986;
  const g = x * -0.9689 + y * 1.8758 + z * 0.0415;
  const bl = x * 0.0557 + y * -0.204 + z * 1.057;
  const lin = (c: number) =>
    c > 0.0031308 ? 1.055 * Math.pow(c, 1 / 2.4) - 0.055 : 12.92 * c;
  return rgbToHex(lin(r) * 255, lin(g) * 255, lin(bl) * 255);
}

export function hexToLab(hex: string) {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  return rgbToLab(rgb.r, rgb.g, rgb.b);
}

export function deltaE(labA: { L: number; a: number; b: number }, labB: { L: number; a: number; b: number }) {
  const dL = labA.L - labB.L;
  const da = labA.a - labB.a;
  const db = labA.b - labB.b;
  return Math.sqrt(dL * dL + da * da + db * db);
}

export type MixMode = "rgb" | "hsl" | "lab";

export function mixHexes(hexA: string, hexB: string, t: number, mode: MixMode = "rgb"): string {
  const clamped = Math.max(0, Math.min(1, t));
  const a = normalizeHex(hexA) ?? "000000";
  const b = normalizeHex(hexB) ?? "000000";
  if (mode === "hsl") {
    const ah = hexToHsl(a);
    const bh = hexToHsl(b);
    if (!ah || !bh) return mixHexes(a, b, clamped, "rgb");
    let h = ah.h + (bh.h - ah.h) * clamped;
    const diff = ((bh.h - ah.h + 540) % 360) - 180;
    h = (ah.h + diff * clamped + 360) % 360;
    return hslToHex(
      h,
      ah.s + (bh.s - ah.s) * clamped,
      ah.l + (bh.l - ah.l) * clamped,
    );
  }
  if (mode === "lab") {
    const al = hexToLab(a);
    const bl = hexToLab(b);
    if (!al || !bl) return mixHexes(a, b, clamped, "rgb");
    return labToRgb(
      al.L + (bl.L - al.L) * clamped,
      al.a + (bl.a - al.a) * clamped,
      al.b + (bl.b - al.b) * clamped,
    );
  }
  const ar = hexToRgb(a);
  const br = hexToRgb(b);
  if (!ar || !br) return "000000";
  return rgbToHex(
    ar.r + (br.r - ar.r) * clamped,
    ar.g + (br.g - ar.g) * clamped,
    ar.b + (br.b - ar.b) * clamped,
  );
}

export function relativeLuminance(hex: string): number {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  return (
    0.2126 * sRgbToLinear(rgb.r) +
    0.7152 * sRgbToLinear(rgb.g) +
    0.0722 * sRgbToLinear(rgb.b)
  );
}

export function contrastRatio(fg: string, bg: string): number {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const [hi, lo] = l1 >= l2 ? [l1, l2] : [l2, l1];
  return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100;
}

export function wcagLevel(ratio: number, isLarge: boolean): "AAA" | "AA" | null {
  if (ratio >= 7) return "AAA";
  if (ratio >= 4.5) return "AA";
  if (isLarge && ratio >= 3) return "AA";
  return null;
}

export function shades(hex: string, count = 10): string[] {
  const base = normalizeHex(hex) ?? "000000";
  return Array.from({ length: count }, (_, i) => mixHexes(base, "000000", i / (count - 1)));
}

export function tints(hex: string, count = 10): string[] {
  const base = normalizeHex(hex) ?? "000000";
  return Array.from({ length: count }, (_, i) => mixHexes(base, "FFFFFF", i / (count - 1)));
}

export function tones(hex: string, count = 10): string[] {
  const base = normalizeHex(hex) ?? "000000";
  return Array.from({ length: count }, (_, i) => mixHexes(base, "808080", i / (count - 1), "rgb"));
}

export type HarmonyType =
  | "complementary"
  | "analogous"
  | "triadic"
  | "tetradic"
  | "split-complementary"
  | "monochromatic";

export function harmonize(hex: string, type: HarmonyType, count = 5): string[] {
  const base = normalizeHex(hex) ?? "808080";
  const hsl = hexToHsl(base);
  if (!hsl) return [base];
  const h = hsl.h;
  const s = hsl.s;
  const l = hsl.l;

  const byHue = (offsets: number[], satShift = 0, lightShift = 0): string[] => {
    return offsets.map((o) =>
      hslToHex(
        (h + o + 360) % 360,
        Math.max(0, Math.min(100, s + satShift)),
        Math.max(0, Math.min(100, l + lightShift)),
      ),
    );
  };

  switch (type) {
    case "complementary":
      return byHue([0, 180, 0, 0, 0], 0, 0).slice(0, count);
    case "analogous":
      return byHue([0, 15, 30, -15, -30]).slice(0, count);
    case "triadic":
      return byHue([0, 120, 240, 0, 0]).slice(0, count);
    case "tetradic":
      return byHue([0, 90, 180, 270, 0]).slice(0, count);
    case "split-complementary":
      return byHue([0, 150, 210, 0, 0]).slice(0, count);
    case "monochromatic":
      return byHue(
        [0, 0, 0, 0, 0],
        0,
        [0, -18, 18, -32, 32].slice(0, count).reduce(() => 0, 0),
      )
        .map((c, i) => {
          const hslc = hexToHsl(c);
          if (!hslc) return c;
          const shifts = [0, -18, 18, -32, 32];
          return hslToHex(hslc.h, Math.max(0, Math.min(100, hslc.s)), Math.max(0, Math.min(100, hslc.l + (shifts[i] ?? 0))));
        })
        .slice(0, count);
    default:
      return [base];
  }
}

export function colorDistance(a: string, b: string): number {
  const la = hexToLab(a);
  const lb = hexToLab(b);
  if (!la || !lb) {
    const ra = hexToRgb(a);
    const rb = hexToRgb(b);
    if (!ra || !rb) return Number.MAX_SAFE_INTEGER;
    return Math.sqrt(
      Math.pow(ra.r - rb.r, 2) + Math.pow(ra.g - rb.g, 2) + Math.pow(ra.b - rb.b, 2),
    );
  }
  return deltaE(la, lb);
}

export function similarColors(hex: string, candidates: string[], limit = 6): string[] {
  return [...candidates]
    .map((c) => ({ c, d: colorDistance(hex, c) }))
    .sort((x, y) => x.d - y.d)
    .slice(0, limit)
    .map((x) => x.c);
}

export function familyOf(hex: string): string {
  const hsl = hexToHsl(hex);
  if (!hsl) return "grey";
  const { h, s, l } = hsl;

  if (l > 93) return "white";
  if (l < 12) return "black";
  if (s < 12) return l > 60 ? "white" : "grey";
  if (s < 20 && l > 80) return "beige";

  if (h < 15) return "red";
  if (h < 45) return "orange";
  if (h < 75) return l > 78 ? "yellow" : "gold";
  if (h < 160) return "green";
  if (h < 185) return "teal";
  if (h < 215) return "blue";
  if (h < 240) return l < 30 ? "navy" : "blue";
  if (h < 285) return "purple";
  if (h < 320) return "magenta";
  if (h < 340) return "pink";
  return "red";
}

export function closestNamedColor(hex: string): { name: string; hex: string; family: string } {
  const normalized = normalizeHex(hex);
  if (!normalized) return { name: "Unknown", hex, family: "grey" };
  const exact = namedColorByHex(normalized);
  if (exact) return { name: exact.name, hex: exact.hex, family: exact.family };
  let best: { name: string; hex: string; family: string } | null = null;
  let bestDistance = Number.POSITIVE_INFINITY;
  for (const c of NAMED_COLORS) {
    const d = colorDistance(normalized, c.hex);
    if (d < bestDistance) {
      bestDistance = d;
      best = { name: c.name, hex: c.hex, family: c.family };
    }
  }
  return best ?? { name: colorDisplayName(normalized), hex: normalized, family: "grey" };
}

export function classifyColor(hex: string): ColorBucket {
  const hsl = hexToHsl(hex);
  if (!hsl) return "grey";
  const { h, s, l } = hsl;

  if (l > 93) return "white";
  if (l < 12) return "black";
  if (s < 12) return l > 55 ? "white" : "grey";

  if (h < 15) return "red";
  if (h < 45) return "orange";
  if (h < 70) return "yellow";
  if (h < 160) return "green";
  if (h < 200) return "blue";
  if (h < 270) return "purple";
  if (h < 330) return "pink";
  return "red";
}

export function colorDisplayName(hex: string): string {
  const rgb = hexToRgb(hex);
  const hsl = hexToHsl(hex);
  if (!rgb || !hsl) return "#" + hex;
  const bucket = classifyColor(hex);

  let shade = "";
  if (hsl.l >= 85) shade = "Very Light";
  else if (hsl.l >= 70) shade = "Light";
  else if (hsl.l >= 45) shade = "Bright";
  else if (hsl.l >= 25) shade = "Deep";
  else shade = "Dark";

  const tones: Record<ColorBucket, string> = {
    red: "Red",
    orange: "Orange",
    yellow: "Yellow",
    green: "Green",
    blue: "Blue",
    purple: "Purple",
    pink: "Pink",
    brown: "Brown",
    black: "Black",
    grey: "Grey",
    white: "White",
  };

  return `${shade} ${tones[bucket]}`;
}

export function textContrast(hex: string): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return "#ffffff";
  const luminance =
    (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
  return luminance > 0.6 ? "#171717" : "#ffffff";
}

export function hexesToCssVars(name: string, hexes: string[]) {
  return `:root {\n${hexes
    .map((hex, i) => `  --${slugify(name)}-${i + 1}: #${normalizeHex(hex)};`)
    .join("\n")}\n}`;
}

export function hexesToTailwind(hexes: string[]) {
  return hexes.map((hex) => `bg-[#${normalizeHex(hex)}]`).join(" ");
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function adjacentContrasts(colors: string[]): number[] {
  const ratios: number[] = [];
  for (let i = 0; i < colors.length - 1; i++) {
    ratios.push(contrastRatio(colors[i], colors[i + 1]));
  }
  return ratios;
}

export function minAdjacentContrast(colors: string[]): number {
  const ratios = adjacentContrasts(colors);
  return ratios.length ? Math.min(...ratios) : 0;
}

export function hueDistribution(colors: string[]): number[] {
  return colors
    .map((c) => hexToHsl(c))
    .filter((hsl): hsl is NonNullable<typeof hsl> => hsl !== null)
    .map((hsl) => hsl.h);
}

export function lightnessRange(colors: string[]): number {
  const lights = colors
    .map((c) => hexToHsl(c))
    .filter((hsl): hsl is NonNullable<typeof hsl> => hsl !== null)
    .map((hsl) => hsl.l);
  if (lights.length < 2) return 0;
  return Math.max(...lights) - Math.min(...lights);
}

export function averagePerceptualDistance(colors: string[]): number {
  if (colors.length < 2) return 0;
  let total = 0;
  let count = 0;
  for (let i = 0; i < colors.length; i++) {
    for (let j = i + 1; j < colors.length; j++) {
      total += colorDistance(colors[i], colors[j]);
      count++;
    }
  }
  return count ? total / count : 0;
}

export interface PaletteQuality {
  score: number;
  harmony: number;
  accessibility: number;
  distinctness: number;
  lightnessSpread: number;
  label: string;
}

export function paletteQuality(colors: string[]): PaletteQuality {
  if (colors.length < 2) {
    return { score: 0, harmony: 0, accessibility: 0, distinctness: 0, lightnessSpread: 0, label: "Too few colors" };
  }

  const contrasts = adjacentContrasts(colors);
  const minC = Math.min(...contrasts);

  let accScore = 0;
  if (minC >= 7) accScore = 100;
  else if (minC >= 4.5) accScore = 70 + ((minC - 4.5) / 2.5) * 30;
  else if (minC >= 3) accScore = 30 + ((minC - 3) / 1.5) * 40;
  else accScore = (minC / 3) * 30;

  const hues = hueDistribution(colors);
  const hueSet = new Set(hues.map((h) => Math.round(h / 30) * 30));
  const hueVariety = Math.min(hueSet.size / Math.max(1, colors.length - 1), 1);
  const avgDist = averagePerceptualDistance(colors);
  const distinctScore = Math.min((avgDist / 50) * 100, 100);

  const lRange = lightnessRange(colors);
  const lightScore = Math.min((lRange / 70) * 100, 100);

  const harmony = Math.round(hueVariety * 50 + lightScore * 0.3 + distinctScore * 0.2);
  const accessibility = Math.round(accScore);
  const distinctness = Math.round(distinctScore);
  const lightnessSpread = Math.round(lightScore);

  const score = Math.round(
    harmony * 0.35 +
    accessibility * 0.30 +
    distinctness * 0.20 +
    lightnessSpread * 0.15
  );

  let label = "Excellent";
  if (score < 40) label = "Needs work";
  else if (score < 60) label = "Fair";
  else if (score < 75) label = "Good";
  else if (score < 90) label = "Very good";

  return { score, harmony, accessibility, distinctness, lightnessSpread, label };
}

export function perceptualSpread(colors: string[]): string[] {
  if (colors.length < 2) return colors;
  const labs = colors
    .map((c) => ({ hex: c, lab: hexToLab(c) }))
    .filter((x): x is { hex: string; lab: { L: number; a: number; b: number } } => x.lab !== null);
  if (labs.length < 2) return colors;

  const Ls = labs.map((x) => x.lab.L);
  const minL = Math.min(...Ls);
  const maxL = Math.max(...Ls);
  const range = maxL - minL;

  if (range < 15) {
    const targetStep = 100 / (colors.length + 1);
    return labs.map((x, i) => {
      const targetL = targetStep * (i + 1);
      const newLab = { ...x.lab, L: Math.max(10, Math.min(95, targetL)) };
      return labToRgb(newLab.L, newLab.a, newLab.b);
    });
  }

  return colors;
}

export type ColorBlindnessType = "protanopia" | "deuteranopia" | "tritanopia" | "achromatopsia";

const CB_MATRICES: Record<ColorBlindnessType, number[][]> = {
  protanopia: [
    [0.567, 0.433, 0, 0, 0.558, 0.442, 0, 0, 0, 0.242, 0.758, 0, 0, 0, 0, 1],
  ],
  deuteranopia: [
    [0.625, 0.375, 0, 0, 0.7, 0.3, 0, 0, 0, 0.3, 0.7, 0, 0, 0, 0, 1],
  ],
  tritanopia: [
    [0.95, 0.05, 0, 0, 0, 0.433, 0.567, 0, 0, 0.475, 0.525, 0, 0, 0, 0, 1],
  ],
  achromatopsia: [
    [0.299, 0.587, 0.114, 0, 0.299, 0.587, 0.114, 0, 0.299, 0.587, 0.114, 0, 0, 0, 0, 1],
  ],
};

function applyMatrix(r: number, g: number, b: number, m: number[]): string {
  const rr = Math.round(Math.max(0, Math.min(255, m[0] * r + m[1] * g + m[2] * b + m[3])));
  const gg = Math.round(Math.max(0, Math.min(255, m[4] * r + m[5] * g + m[6] * b + m[7])));
  const bb = Math.round(Math.max(0, Math.min(255, m[8] * r + m[9] * g + m[10] * b + m[11])));
  return rgbToHex(rr, gg, bb);
}

export function simulateColorBlindness(hex: string, type: ColorBlindnessType): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  return applyMatrix(rgb.r, rgb.g, rgb.b, CB_MATRICES[type].flat());
}

export const COLOR_BLINDNESS_TYPES: { key: ColorBlindnessType; label: string; desc: string }[] = [
  { key: "protanopia", label: "Protanopia", desc: "Red-blind (~1% of males)" },
  { key: "deuteranopia", label: "Deuteranopia", desc: "Green-blind (~1% of males)" },
  { key: "tritanopia", label: "Tritanopia", desc: "Blue-blind (~0.003%)" },
  { key: "achromatopsia", label: "Achromatopsia", desc: "Total color blindness (~0.003%)" },
];

export function paletteToSvgDataUri(colors: string[], width = 600, height = 100): string {
  const w = colors.length;
  const sw = width / w;
  const rects = colors.map((c, i) => `<rect x="${i * sw}" y="0" width="${sw}" height="${height}" fill="#${c}"/>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${rects}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function svgExport(name: string, colors: string[]): string {
  const w = colors.length;
  const sw = 120;
  const h = 160;
  const rects = colors.map((c, i) => 
    `<rect x="${i * sw}" y="0" width="${sw}" height="${h}" fill="#${c}"/>
     <text x="${i * sw + sw / 2}" y="${h - 12}" text-anchor="middle" font-family="monospace" font-size="12" fill="white" opacity="0.9">#${c}</text>`
  ).join("\n    ");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w * sw} ${h}" width="${w * sw}" height="${h}">
  <title>${name} palette</title>
  <rect width="${w * sw}" height="${h}" rx="8" fill="#111"/>
  ${rects}
</svg>`;
}
