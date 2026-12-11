export function sanitizeName(name: string) {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "palette"
  );
}

export function cssExport(name: string, colors: string[]) {
  return `:root {
${colors.map((c, i) => `  --${sanitizeName(name)}-${i + 1}: #${c};`).join("\n")}
}

/* ${name} palette */
.${sanitizeName(name)}-palette {
${colors.map((c, i) => `  --color-${i + 1}: #${c};`).join("\n")}
  display: grid;
  grid-template-columns: repeat(${colors.length}, 1fr);
  gap: 0;
}`;
}

export function tailwindExport(name: string, colors: string[]) {
  const hexes = colors.map((c) => `"#${c}"`).join(", ");
  return `module.exports = {
  theme: {
    extend: {
      colors: {
        ${sanitizeName(name)}: [
${colors.map((c) => `          "#${c}",`).join("\n")}
        ],
      },
    },
  },
}

// Usage:
// <div className="bg-${sanitizeName(name)}-0" />
// Palette hex codes: ${hexes}`;
}

export function svgExport(name: string, colors: string[]): string {
  const sw = 120;
  const h = 160;
  const w = colors.length;
  const rects = colors.map((c, i) => 
    `  <rect x="${i * sw}" y="0" width="${sw}" height="${h}" fill="#${c}"/>
  <text x="${i * sw + sw / 2}" y="${h - 12}" text-anchor="middle" font-family="monospace" font-size="12" fill="white" opacity="0.9">#${c}</text>`
  ).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w * sw} ${h}" width="${w * sw}" height="${h}">
  <title>${name} color palette</title>
  <rect width="${w * sw}" height="${h}" rx="8" fill="#111"/>
${rects}
</svg>`;
}

export function embedExport(name: string, colors: string[], siteUrl: string): string {
  const slug = sanitizeName(name);
  const href = `${siteUrl}/palette/${slug}`;
  const swatches = colors.map((c) => `<div style="flex:1;background:#${c};"></div>`).join("");
  return `<!-- ${name} palette from Color Palettes -->
<a href="${href}" target="_blank" rel="noopener" style="display:block;width:400px;height:80px;border-radius:8px;overflow:hidden;text-decoration:none;box-shadow:0 2px 8px rgba(0,0,0,0.1);">
  <div style="display:flex;width:100%;height:100%;">${swatches}</div>
</a>`;
}

export function jsonExport(name: string, colors: string[]): string {
  return JSON.stringify({
    name,
    colors: colors.map((c) => ({
      hex: `#${c}`,
      rgb: (() => {
        const r = parseInt(c.slice(0, 2), 16);
        const g = parseInt(c.slice(2, 4), 16);
        const b = parseInt(c.slice(4, 6), 16);
        return { r, g, b };
      })(),
    })),
  }, null, 2);
}

export function scssExport(name: string, colors: string[]): string {
  const slug = sanitizeName(name);
  return colors
    .map((c, i) => `$${slug}-${i + 1}: #${c};`)
    .join("\n") + `\n\n// Usage: color: $${slug}-1;`;
}

export function androidExport(name: string, colors: string[]): string {
  return `<!-- colors.xml -->
<resources>
${colors.map((c, i) => `  <color name="${sanitizeName(name)}_${i + 1}">#${c}</color>`).join("\n")}
</resources>`;
}

export function swiftExport(name: string, colors: string[]): string {
  const slug = sanitizeName(name);
  return `import SwiftUI

extension Color {
${colors.map((c, i) => `  static let ${slug}_${i + 1} = Color(red: ${(parseInt(c.slice(0, 2), 16) / 255).toFixed(3)}, green: ${(parseInt(c.slice(2, 4), 16) / 255).toFixed(3)}, blue: ${(parseInt(c.slice(4, 6), 16) / 255).toFixed(3)})`).join("\n")}
}`;
}
