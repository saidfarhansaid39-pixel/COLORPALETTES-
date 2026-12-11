"use client";

import { useActionState, useState } from "react";
import { createPalette } from "@/lib/actions";
import { textContrast } from "@/lib/color";

const DEFAULT_COLORS = ["FF6B6B", "FFD93D", "6BCB77", "4D96FF"];

function randomHarmonious(count: number): string[] {
  const base = Math.floor(Math.random() * 360);
  const sat = 55 + Math.floor(Math.random() * 30);
  const light = 45 + Math.floor(Math.random() * 25);
  const hueSteps = [0, 30, -30, 60, -60, 90, 180, 120];
  const colors: string[] = [];
  for (let i = 0; i < count; i++) {
    const hue = (base + hueSteps[i % hueSteps.length] + 360) % 360;
    colors.push(hslToHex(hue, sat + (i % 3) * 4, light + (i % 4) * 5 - 7));
  }
  return colors;
}

function hslToHex(h: number, s: number, l: number): string {
  const c = (1 - Math.abs(2 * l - 100) / 100) * (s / 100);
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l / 100 - c / 2;
  let rgb: [number, number, number];
  if (h < 60) rgb = [c, x, 0];
  else if (h < 120) rgb = [x, c, 0];
  else if (h < 180) rgb = [0, c, x];
  else if (h < 240) rgb = [0, x, c];
  else if (h < 300) rgb = [x, 0, c];
  else rgb = [c, 0, x];
  return rgb
    .map((v) => Math.round((v + m) * 255).toString(16).padStart(2, "0").toUpperCase())
    .join("");
}

export function CreatePaletteForm({
  initialColors,
  initialName,
}: {
  initialColors?: string[];
  initialName?: string;
}) {
  const [colors, setColors] = useState<string[]>(
    initialColors && initialColors.length ? initialColors : DEFAULT_COLORS,
  );
  const [name, setName] = useState(initialName ?? "");
  const [state, formAction, isPending] = useActionState(createPalette, undefined);

  function updateColor(i: number, value: string) {
    setColors((prev) =>
      prev.map((c, idx) => (idx === i ? value.replace(/^#/, "").toUpperCase() : c)),
    );
  }

  function addColor() {
    setColors((prev) => (prev.length >= 8 ? prev : [...prev, "CCCCCC"]));
  }

  function removeColor(i: number) {
    setColors((prev) => (prev.length <= 2 ? prev : prev.filter((_, idx) => idx !== i)));
  }

  function randomize() {
    setColors(randomHarmonious(colors.length));
  }

  return (
    <div className="w-full max-w-xl">
      <div className="mb-6 flex h-20 w-full overflow-hidden rounded-xl border border-[var(--border)]">
        {colors.map((hex, i) => (
          <div
            key={i}
            className="flex flex-1 items-end justify-center pb-1.5"
            style={{ backgroundColor: `#${hex}` }}
          >
            <span className="text-[11px] font-semibold" style={{ color: textContrast(hex) }}>
              #{hex}
            </span>
          </div>
        ))}
      </div>

      <form action={formAction} className="space-y-5">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-sm font-semibold text-[var(--foreground)]"
          >
            Palette name
          </label>
          <input
            id="name"
            name="name"
            required
            minLength={2}
            maxLength={60}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Sunset Vibes"
            className="field h-11 px-3 text-base"
          />
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="block text-sm font-semibold text-[var(--foreground)]">
              Colors
            </label>
            <button
              type="button"
              onClick={randomize}
              className="btn btn-secondary btn-sm"
            >
              <svg aria-hidden width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 12a8 8 0 0 1 14.9-3M20 12a8 8 0 0 1-14.9 3M18 4v5h-5M6 20v-5h5" />
              </svg>
              Randomize
            </button>
          </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {colors.map((hex, i) => (
            <div
              key={i}
              className="relative flex flex-col items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] p-3"
            >
              <label className="relative h-16 w-16 cursor-pointer overflow-hidden rounded-lg" style={{ background: `#${hex}` }}>
                <input
                  type="color"
                  value={`#${hex}`}
                  onChange={(e) => updateColor(i, e.target.value)}
                  aria-label={`Color ${i + 1}`}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </label>
              <code className="font-mono-codes text-sm font-medium text-[var(--muted)]">#{hex}</code>
              <button
                type="button"
                onClick={() => removeColor(i)}
                disabled={colors.length <= 2}
                className="absolute right-1 top-1 rounded p-1 text-[var(--faint)] hover:text-red-600 disabled:opacity-30"
                aria-label={`Remove color ${i + 1}`}
              >
                <svg aria-hidden width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addColor}
          disabled={colors.length >= 8}
          className="mt-3 rounded-lg border border-dashed border-[var(--border-strong)] px-4 py-2 text-sm font-semibold text-[var(--muted)] transition-colors hover:border-[var(--foreground)] hover:text-[var(--foreground)] disabled:opacity-40"
        >
          + Add color
        </button>
        <input type="hidden" name="colors" value={colors.join(",")} />
      </div>

      <div>
        <label
          htmlFor="tags"
          className="mb-1.5 block text-sm font-semibold text-[var(--foreground)]"
        >
          Tags
        </label>
        <input
          id="tags"
          name="tags"
          placeholder="e.g. sunset, warm, gradient"
          className="field h-11 px-3 text-base"
        />
        <p className="mt-1.5 text-sm text-[var(--muted)]">
          Comma separated, up to 6 tags.
        </p>
      </div>

      {state?.error && (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-base text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300"
        >
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="btn btn-primary w-full"
      >
        {isPending ? "Publishing…" : "Publish palette"}
      </button>
      </form>
    </div>
  );
}
