"use client";

import { useRef, useCallback } from "react";

function textColor(hex: string): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return r * 0.299 + g * 0.587 + b * 0.114 > 150 ? "#000000" : "#FFFFFF";
}

function ensureHash(hex: string): string {
  return hex.startsWith("#") ? hex : `#${hex}`;
}

function renderToCanvas(
  name: string,
  colors: string[]
): HTMLCanvasElement {
  const W = 800;
  const H = 400;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, W, H);

  const swatchH = 240;
  const swatchY = 90;
  const sw = W / colors.length;

  colors.forEach((hex, i) => {
    ctx.fillStyle = ensureHash(hex);
    ctx.fillRect(Math.round(i * sw), swatchY, Math.ceil(sw), swatchH);
  });

  ctx.fillStyle = "#1c1b17";
  ctx.font = '600 28px Georgia, "Times New Roman", serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(name, W / 2, 45);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  colors.forEach((hex, i) => {
    const x = Math.round(i * sw + sw / 2);
    const y = swatchY + swatchH - 28;
    const tc = textColor(ensureHash(hex));

    ctx.fillStyle = tc === "#FFFFFF" ? "rgba(0,0,0,0.35)" : "rgba(255,255,255,0.35)";
    const tw = ctx.measureText(ensureHash(hex).toUpperCase()).width + 12;
    const th = 22;
    ctx.beginPath();
    ctx.roundRect(x - tw / 2, y - th / 2, tw, th, 4);
    ctx.fill();

    ctx.fillStyle = tc;
    ctx.font = '600 13px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(ensureHash(hex).toUpperCase(), x, y + 1);
  });

  ctx.fillStyle = "#9CA3AF";
  ctx.font = '500 11px system-ui, sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  ctx.fillText("Color Palettes", W / 2, H - 14);

  return canvas;
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function renderSvg(name: string, colors: string[]): string {
  const W = 800;
  const H = 400;
  const swatchH = 240;
  const swatchY = 90;
  const sw = W / colors.length;

  const rects = colors
    .map(
      (hex, i) =>
        `<rect x="${i * sw}" y="${swatchY}" width="${sw}" height="${swatchH}" fill="${ensureHash(hex)}" />`
    )
    .join("\n    ");

  const labels = colors
    .map((hex, i) => {
      const h = ensureHash(hex);
      const tc = textColor(h);
      const x = i * sw + sw / 2;
      const y = swatchY + swatchH - 28;
      return `<rect x="${x - 32}" y="${y - 11}" width="64" height="22" rx="4" fill="${tc === "#FFFFFF" ? "rgba(0,0,0,0.35)" : "rgba(255,255,255,0.35)"}" />
    <text x="${x}" y="${y + 1}" text-anchor="middle" dominant-baseline="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" font-weight="600" fill="${tc}">${h.toUpperCase()}</text>`;
    })
    .join("\n    ");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#FFFFFF" />
  <text x="${W / 2}" y="45" text-anchor="middle" dominant-baseline="middle" font-family="Georgia, serif" font-size="28" font-weight="600" fill="#1c1b17">${name}</text>
  ${rects}
  ${labels}
  <text x="${W / 2}" y="${H - 14}" text-anchor="middle" dominant-baseline="bottom" font-family="system-ui, sans-serif" font-size="11" font-weight="500" fill="#9CA3AF">Color Palettes</text>
</svg>`;
}

export function PaletteImageExport({
  name,
  colors,
}: {
  name: string;
  colors: string[];
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const W = 800;
    const H = 400;
    canvas.width = W;
    canvas.height = H;

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, W, H);

    const swatchH = 240;
    const swatchY = 90;
    const sw = W / colors.length;

    colors.forEach((hex, i) => {
      ctx.fillStyle = ensureHash(hex);
      ctx.fillRect(Math.round(i * sw), swatchY, Math.ceil(sw), swatchH);
    });

    ctx.fillStyle = "#1c1b17";
    ctx.font = '600 28px Georgia, "Times New Roman", serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(name, W / 2, 45);

    colors.forEach((hex, i) => {
      const x = Math.round(i * sw + sw / 2);
      const y = swatchY + swatchH - 28;
      const tc = textColor(ensureHash(hex));

      ctx.fillStyle =
        tc === "#FFFFFF" ? "rgba(0,0,0,0.35)" : "rgba(255,255,255,0.35)";
      const tw = ctx.measureText(ensureHash(hex).toUpperCase()).width + 12;
      const th = 22;
      ctx.beginPath();
      ctx.roundRect(x - tw / 2, y - th / 2, tw, th, 4);
      ctx.fill();

      ctx.fillStyle = tc;
      ctx.font = '600 13px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(ensureHash(hex).toUpperCase(), x, y + 1);
    });

    ctx.fillStyle = "#9CA3AF";
    ctx.font = '500 11px system-ui, sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText("Color Palettes", W / 2, H - 14);
  }, [name, colors]);

  function downloadPng() {
    const canvas = renderToCanvas(name, colors);
    canvas.toBlob((blob) => {
      if (blob) {
        const safeName = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        downloadBlob(blob, `${safeName}.png`);
      }
    }, "image/png");
  }

  function downloadSvg() {
    const svg = renderSvg(name, colors);
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const safeName = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    downloadBlob(blob, `${safeName}.svg`);
  }

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
      <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-50">
        Export Palette
      </h3>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        Download a clean image of your palette for sharing.
      </p>

      <div className="mt-4 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-700">
        <canvas
          ref={(el) => {
            canvasRef.current = el;
            if (el) draw();
          }}
          width={800}
          height={400}
          className="block w-full"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={downloadPng}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 active:bg-zinc-800 sm:h-9 sm:w-auto dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          <svg
            aria-hidden
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
          </svg>
          Download as PNG
        </button>
        <button
          type="button"
          onClick={downloadSvg}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 px-4 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 active:bg-zinc-200/70 sm:h-9 sm:w-auto dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 dark:active:bg-zinc-800"
        >
          <svg
            aria-hidden
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
          </svg>
          Download as SVG
        </button>
      </div>
    </div>
  );
}
