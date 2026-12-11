"use client";

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function sanitizeName(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "palette";
}

export function downloadSvg(name: string, colors: string[]) {
  const w = 1200;
  const h = Math.max(200, Math.ceil(w / colors.length));
  const sw = w / colors.length;
  const rects = colors
    .map((c, i) => {
      const x = (i * sw).toFixed(2);
      return `<rect x="${x}" y="0" width="${sw.toFixed(2)}" height="${h}" fill="#${c}"/>`;
    })
    .join("\n  ");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  ${rects}
</svg>`;
  triggerDownload(new Blob([svg], { type: "image/svg+xml" }), `${sanitizeName(name)}.svg`);
}

export function downloadPng(name: string, colors: string[]) {
  const w = 1200;
  const h = 630;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const sw = w / colors.length;
  colors.forEach((c, i) => {
    ctx.fillStyle = `#${c}`;
    ctx.fillRect(i * sw, 0, sw, h);
  });
  canvas.toBlob((blob) => {
    if (blob) triggerDownload(blob, `${sanitizeName(name)}.png`);
  }, "image/png");
}

export function downloadCss(name: string, colors: string[]) {
  const css = `:root {
${colors
  .map((c, i) => `  --${sanitizeName(name)}-${i + 1}: #${c};`)
  .join("\n")}
}

/* ${name} palette */
.${sanitizeName(name)}-palette {
${colors
  .map((c, i) => `  --color-${i + 1}: #${c};`)
  .join("\n")}
  display: grid;
  grid-template-columns: repeat(${colors.length}, 1fr);
  gap: 0;
}
`;
  triggerDownload(new Blob([css], { type: "text/css" }), `${sanitizeName(name)}.css`);
}

export function downloadTailwind(name: string, colors: string[]) {
  const hexes = colors.map((c) => `"#${c}"`).join(", ");
  const config = `module.exports = {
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
  triggerDownload(
    new Blob([config], { type: "text/javascript" }),
    `${sanitizeName(name)}-tailwind.js`,
  );
}

function pdfEscape(text: string) {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

export function downloadPdf(name: string, colors: string[]) {
  const w = 595;
  const h = 842;
  const sw = w / colors.length;

  const content: string[] = [];
  colors.forEach((c, i) => {
    const r = parseInt(c.slice(0, 2), 16) / 255;
    const g = parseInt(c.slice(2, 4), 16) / 255;
    const b = parseInt(c.slice(4, 6), 16) / 255;
    content.push(`${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} rg`);
    content.push(`${(i * sw).toFixed(2)} 0 ${sw.toFixed(2)} ${h} re f`);
  });
  content.push(`BT /F1 14 Tf 0 0 0 rg 50 30 Td (${pdfEscape(name)} - ${colors.map((c) => `#${c}`).join(" ")}) Tj ET`);

  const stream = content.join("\n");
  const streamBytes = new TextEncoder().encode(stream).length;

  const objects: string[] = [];
  const offsets: number[] = [];

  const ref = (n: number) => n;

  objects.push(`<< /Type /Catalog /Pages ${ref(2)} 0 R >>`);
  objects.push(`<< /Type /Pages /Kids [${ref(3)} 0 R] /Count 1 >>`);
  objects.push(
    `<< /Type /Page /Parent ${ref(2)} 0 R /MediaBox [0 0 ${w} ${h}] /Resources << /Font << /F1 ${ref(5)} 0 R >> >> /Contents ${ref(4)} 0 R >>`,
  );
  objects.push(`<< /Length ${streamBytes} >>\nstream\n${stream}\nendstream`);
  objects.push(`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>`);

  let pdf = "%PDF-1.4\n";
  for (let i = 0; i < objects.length; i++) {
    offsets[i] = new TextEncoder().encode(pdf).length;
    pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
  }

  const xrefStart = new TextEncoder().encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 0; i < objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\n`;
  pdf += `startxref\n${xrefStart}\n%%EOF`;

  triggerDownload(new Blob([pdf], { type: "application/pdf" }), `${sanitizeName(name)}.pdf`);
}

export function cssVariables(colors: string[]) {
  return `:root {\n${colors
    .map((c, i) => `  --c${i + 1}: #${c};`)
    .join("\n")}\n}`;
}

export function tailwindClasses(colors: string[]) {
  return colors.map((c) => `bg-[#${c}]`).join(" ");
}
