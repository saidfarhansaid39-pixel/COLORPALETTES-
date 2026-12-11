"use client";

import { useState, useRef, useCallback } from "react";

const ACCEPTED = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 10 * 1024 * 1024;

function rgbToHex(r: number, g: number, b: number): string {
  return (
    "#" +
    [r, g, b].map((c) => Math.round(c).toString(16).padStart(2, "0")).join("")
  ).toUpperCase();
}

function extractColors(image: HTMLImageElement, k = 5, maxIter = 20): string[] {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d")!;
  const maxW = 200;
  const scale = Math.min(maxW / image.naturalWidth, 1);
  canvas.width = Math.round(image.naturalWidth * scale);
  canvas.height = Math.round(image.naturalHeight * scale);
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

  const pixels: [number, number, number][] = [];
  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3];
    if (a < 128) continue;
    pixels.push([data[i], data[i + 1], data[i + 2]]);
  }
  if (pixels.length === 0) return [];

  const centroids: [number, number, number][] = [];
  for (let i = 0; i < k; i++) {
    centroids.push([...pixels[Math.floor(Math.random() * pixels.length)]]);
  }

  const assignments = new Int32Array(pixels.length);
  for (let iter = 0; iter < maxIter; iter++) {
    let changed = false;
    for (let p = 0; p < pixels.length; p++) {
      const [pr, pg, pb] = pixels[p];
      let best = 0;
      let bestDist = Infinity;
      for (let c = 0; c < k; c++) {
        const dr = pr - centroids[c][0];
        const dg = pg - centroids[c][1];
        const db = pb - centroids[c][2];
        const dist = dr * dr + dg * dg + db * db;
        if (dist < bestDist) {
          bestDist = dist;
          best = c;
        }
      }
      if (assignments[p] !== best) {
        assignments[p] = best;
        changed = true;
      }
    }
    if (!changed) break;

    const sums = Array.from({ length: k }, () => [0, 0, 0, 0]);
    for (let p = 0; p < pixels.length; p++) {
      const c = assignments[p];
      sums[c][0] += pixels[p][0];
      sums[c][1] += pixels[p][1];
      sums[c][2] += pixels[p][2];
      sums[c][3]++;
    }
    for (let c = 0; c < k; c++) {
      if (sums[c][3] === 0) continue;
      centroids[c] = [
        sums[c][0] / sums[c][3],
        sums[c][1] / sums[c][3],
        sums[c][2] / sums[c][3],
      ];
    }
  }

  const counts = new Int32Array(k);
  for (let p = 0; p < pixels.length; p++) counts[assignments[p]]++;

  const indexed = centroids.map((c, i) => ({
    hex: rgbToHex(c[0], c[1], c[2]),
    count: counts[i],
  }));
  indexed.sort((a, b) => b.count - a.count);
  return indexed.map((c) => c.hex);
}

export function ImagePicker({
  onColors,
}: {
  onColors?: (colors: string[]) => void;
}) {
  const [preview, setPreview] = useState<string | null>(null);
  const [colors, setColors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const process = useCallback(
    (file: File) => {
      if (!ACCEPTED.includes(file.type)) {
        setError("Please upload a JPG, PNG, or WebP image.");
        return;
      }
      if (file.size > MAX_SIZE) {
        setError("Image must be under 10 MB.");
        return;
      }
      setError(null);
      setLoading(true);
      setColors([]);

      const url = URL.createObjectURL(file);
      setPreview(url);

      const img = new Image();
      img.onload = () => {
        try {
          const result = extractColors(img);
          setColors(result);
        } catch {
          setError("Failed to extract colors. Try another image.");
        }
        setLoading(false);
      };
      img.onerror = () => {
        setError("Could not read image file.");
        setLoading(false);
      };
      img.src = url;
    },
    []
  );

  function onFile(f: File | undefined) {
    if (f) process(f);
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) process(file);
  }

  return (
    <div className="card p-4 sm:p-6">
      <h3 className="text-xl font-bold tracking-tight text-[var(--foreground)]">
        Extract from Image
      </h3>
      <p className="mt-1 text-base text-[var(--muted)]">
        Upload or drop an image to extract its dominant colors.
      </p>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        className={`mt-4 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-10 text-center transition-colors ${
          dragging
            ? "border-[var(--primary)] bg-[var(--primary-soft)]"
            : "border-[var(--border-strong)] hover:border-[var(--primary)] hover:bg-[var(--surface-soft)]"
        }`}
      >
        <svg
          aria-hidden
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-[var(--faint)]"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
        </svg>
        <p className="text-base font-semibold text-[var(--muted)]">
          Drag & drop or{" "}
          <span className="text-[var(--primary)] underline">
            browse
          </span>
        </p>
        <p className="text-sm text-[var(--faint)]">
          JPG, PNG, WebP — max 10 MB
        </p>
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED.join(",")}
          className="hidden"
          onChange={(e) => onFile(e.target.files?.[0])}
        />
      </div>

      {error && (
        <p className="mt-3 text-base text-red-600 dark:text-red-400">{error}</p>
      )}

      {preview && (
        <div className="mt-4">
          <div className="relative overflow-hidden rounded-xl border border-[var(--border)]">
            <img
              src={preview}
              alt="Uploaded preview"
              className="max-h-48 w-full object-contain"
            />
            {loading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                <div className="flex items-center gap-2 rounded-lg bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--foreground)] shadow-lg">
                  <svg
                    className="h-4 w-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="3"
                      className="opacity-25"
                    />
                    <path
                      d="M4 12a8 8 0 0 1 8-8"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      className="opacity-75"
                    />
                  </svg>
                  Extracting colors...
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {colors.length > 0 && (
        <div className="mt-4 animate-palette-in">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-[var(--muted)]">
            Extracted palette
          </p>
          <div className="flex h-14 overflow-hidden rounded-xl border border-[var(--border)]">
            {colors.map((hex, i) => (
              <div
                key={i}
                className="swatch-transition group/swatch relative flex-1"
                style={{ backgroundColor: hex }}
              >
                <span className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 rounded bg-black/60 px-1.5 py-0.5 font-mono-codes text-[10px] font-semibold text-white opacity-0 backdrop-blur-sm transition-opacity group-hover/swatch:opacity-100">
                  {hex}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {colors.map((hex, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface-soft)] px-2 py-1 font-mono-codes text-xs text-[var(--muted)]"
              >
                <span
                  className="inline-block h-2 w-2 rounded-sm"
                  style={{ backgroundColor: hex }}
                />
                {hex}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onColors?.(colors)}
            className="btn btn-primary mt-4 w-full sm:w-auto"
          >
            <svg
              aria-hidden
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
            Use this palette
          </button>
        </div>
      )}
    </div>
  );
}
