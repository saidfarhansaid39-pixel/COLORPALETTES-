import { normalizeHex } from "@/lib/color";

function download(name: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportPaletteSvg(name: string, hexes: string[]) {
  const h = 400;
  const sw = 800 / hexes.length;
  const rects = hexes
    .map(
      (hex, i) =>
        `<rect x="${i * sw}" y="0" width="${sw}" height="${h}" fill="#${normalizeHex(hex)}"/><text x="${i * sw + 12}" y="${h - 14}" font-family="monospace" font-size="18" fill="${i % 2 ? "#ffffff" : "#111827"}">${normalizeHex(hex)}</text>`,
    )
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="${h}" viewBox="0 0 800 ${h}">${rects}</svg>`;
  download(`${slugFor(name)}.svg`, svg, "image/svg+xml");
}

export function exportPalettePng(name: string, hexes: string[]) {
  const canvas = document.createElement("canvas");
  canvas.width = 800;
  canvas.height = 400;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const sw = 800 / hexes.length;
  hexes.forEach((hex, i) => {
    ctx.fillStyle = `#${normalizeHex(hex)}`;
    ctx.fillRect(i * sw, 0, sw, 400);
  });
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slugFor(name)}.png`;
    a.click();
    URL.revokeObjectURL(url);
  });
}

export function exportPaletteJson(name: string, hexes: string[]) {
  const payload = {
    name,
    colors: hexes.map((hex) => `#${normalizeHex(hex)}`),
    generatedBy: "Color Palettes color palette generator",
  };
  download(`${slugFor(name)}.json`, JSON.stringify(payload, null, 2), "application/json");
}

export function exportCss(name: string, hexes: string[]) {
  const css = `/* ${name} — generated with Color Palettes */\n${hexes
    .map(
      (hex, i) =>
        `.color-${i + 1} { background: #${normalizeHex(hex)}; }\n/* #${normalizeHex(hex)} */`,
    )
    .join("\n")}`;
  download(`${slugFor(name)}.css`, css, "text/css");
}

export function exportCssVars(name: string, hexes: string[]) {
  const prefix = slugFor(name).replace(/-/g, "_");
  const vars = `:root {\n${hexes
    .map((hex, i) => `  --${prefix}-${i + 1}: #${normalizeHex(hex)};`)
    .join("\n")}\n}`;
  download(`${slugFor(name)}-vars.css`, vars, "text/css");
}

export function exportTailwind(name: string, hexes: string[]) {
  const key = slugFor(name);
  const config = `module.exports = {\n  theme: {\n    extend: {\n      colors: {\n        ${key}: {\n${hexes
        .map((hex, i) => `          ${i + 1}: '#${normalizeHex(hex)}',`)
        .join("\n")}\n        },\n      },\n    },\n  },\n}`;
  download(`${key}-tailwind.js`, config, "text/javascript");
}

export function exportGradientPng(css: string, name: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 800;
  canvas.height = 500;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.fillStyle = css;
  ctx.fillRect(0, 0, 800, 500);
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slugFor(name)}.png`;
    a.click();
    URL.revokeObjectURL(url);
  });
}

export function slugFor(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "color";
}
