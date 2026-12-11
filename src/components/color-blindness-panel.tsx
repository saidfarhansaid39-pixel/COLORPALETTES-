"use client";

import { useState } from "react";
import {
  simulateColorBlindness,
  COLOR_BLINDNESS_TYPES,
  textContrast,
  type ColorBlindnessType,
} from "@/lib/color";

export function ColorBlindnessPanel({ colors }: { colors: string[] }) {
  const [active, setActive] = useState<ColorBlindnessType>("protanopia");
  const sim = COLOR_BLINDNESS_TYPES.find((t) => t.key === active)!;

  return (
    <section className="card p-5">
      <h3 className="mb-1 text-base font-semibold tracking-tight text-[var(--foreground)]">
        Color blindness
      </h3>
      <p className="mb-3 text-xs leading-relaxed text-[var(--muted)]">
        See how this palette appears to people with color vision deficiency.
      </p>

      <div className="mb-4 flex flex-wrap gap-1.5">
        {COLOR_BLINDNESS_TYPES.map((t) => (
          <button
            key={t.key}
            onClick={() => setActive(t.key)}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
              active === t.key
                ? "bg-[var(--primary)] text-white"
                : "bg-[var(--surface-soft)] text-[var(--muted)] hover:text-[var(--foreground)]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <p className="mb-2 text-[10px] text-[var(--faint)]">
        {sim.desc}
      </p>

      <div className="mb-3 flex h-14 overflow-hidden rounded-lg border border-[var(--border)]">
        {colors.map((hex, i) => (
          <div
            key={i}
            className="relative flex-1"
            style={{ backgroundColor: `#${simulateColorBlindness(hex, active)}` }}
          >
            <span
              className="absolute bottom-1 left-1 text-[8px] font-mono font-semibold opacity-70"
              style={{ color: textContrast(simulateColorBlindness(hex, active)) }}
            >
              #{simulateColorBlindness(hex, active)}
            </span>
          </div>
        ))}
      </div>

      <div className="flex h-10 overflow-hidden rounded-lg border border-[var(--border)]">
        {colors.map((hex, i) => (
          <div
            key={i}
            className="relative flex-1"
            style={{ backgroundColor: `#${hex}` }}
          />
        ))}
      </div>
      <p className="mt-1.5 text-center text-[10px] text-[var(--faint)]">Original</p>
    </section>
  );
}
