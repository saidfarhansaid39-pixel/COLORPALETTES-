"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  generatePalette,
  type PaletteMode,
} from "@/lib/palette-engine";
import {
  normalizeHex,
  hexToRgb,
  hexToHsl,
  textContrast,
} from "@/lib/color";
import { useCopy } from "@/lib/use-copy";
import { track } from "@/lib/analytics";

const DEFAULT_HEXES = ["#B4553D", "#E5B167", "#7A6F6A", "#1C1B17"];

type LockedState = Record<number, boolean>;

export function HeroGenerator() {
  const [hexes, setHexes] = useState(DEFAULT_HEXES);
  const [locked, setLocked] = useState<LockedState>({});
  const [mode, setMode] = useState<PaletteMode>("harmonious");
  const [copied, setCopied] = useState(-1);
  const [autoPlay, setAutoPlay] = useState(true);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [shift, setShift] = useState(0);
  const lastChangeRef = useRef(0);
  const { copy } = useCopy();

  const regenerate = useCallback(
    (nextMode: PaletteMode = mode, silent = false) => {
      if (!silent) {
        track("palette_generated", { mode: nextMode, count: 4, source: "home_hero" });
      }
      lastChangeRef.current = Date.now();
      setShift((s) => s + 1);
      const next = generatePalette({
        mode: nextMode,
        count: 4,
        seed: Date.now(),
      });
      setHexes((prev) => prev.map((hex, i) => (locked[i] ? hex : next[i])));
    },
    [locked, mode],
  );

  const cycleMode = useCallback(() => {
    const modes: PaletteMode[] = [
      "harmonious",
      "monochromatic",
      "complementary",
      "analogous",
      "pastel",
      "neon",
      "earth",
      "vintage",
      "minimalist",
      "luxury",
    ];
    const idx = modes.indexOf(mode);
    const nextMode = modes[(idx + 1) % modes.length];
    setMode(nextMode);
    regenerate(nextMode);
  }, [mode, regenerate]);

  useEffect(() => {
    lastChangeRef.current = Date.now();
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!autoPlay || paused || reduceMotion) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      const now = Date.now();
      if (now - lastChangeRef.current < 6200) return;
      lastChangeRef.current = now;
      setShift((s) => s + 1);
      regenerate(mode, true);
    }, 500);
    return () => window.clearInterval(id);
  }, [autoPlay, paused, reduceMotion, regenerate, mode]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      )
        return;
      if (e.key === " ") {
        e.preventDefault();
        regenerate();
      } else if (e.key.toLowerCase() === "r") {
        e.preventDefault();
        cycleMode();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [regenerate, cycleMode]);

  const handleCopy = (hex: string, i: number) => {
    copy(hex);
    setCopied(i);
    window.setTimeout(() => setCopied(-1), 1200);
    track("color_copied", { source: "home_hero", index: String(i) });
  };

  const copyAll = () => {
    copy(hexes.join(", "));
    track("color_copied", { source: "home_hero", palette: "true" });
  };

  const details = useMemo(
    () =>
      hexes.map((hex) => {
        const rgb = hexToRgb(hex);
        const hsl = hexToHsl(hex);
        const fg = textContrast(hex);
        return {
          rgb: rgb ? `${rgb.r}, ${rgb.g}, ${rgb.b}` : "",
          hsl: hsl ? `${Math.round(hsl.h)}, ${Math.round(hsl.s)}%, ${Math.round(hsl.l)}%` : "",
          fg,
        };
      }),
    [hexes],
  );

  return (
    <div className="w-full">
      <div
        className="grid h-[340px] grid-cols-2 overflow-hidden rounded-[20px] shadow-[0_20px_50px_rgba(0,0,0,0.12)] sm:flex sm:h-[420px] lg:h-[500px]"
        role="region"
        aria-label="Interactive palette generator with auto-changing colors"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(e) => {
          const next = e.relatedTarget;
          if (!(next instanceof Node) || !e.currentTarget.contains(next)) {
            setPaused(false);
          }
        }}
      >
        {hexes.map((hex, i) => {
          const fg = details[i].fg;
          return (
            <div
              key={i}
              className="hero-swatch group relative h-full w-full sm:min-w-0 sm:basis-0 sm:grow"
              style={{ backgroundColor: `#${normalizeHex(hex)}` }}
            >
              <button
                onClick={() => handleCopy(hex, i)}
                aria-label={`Copy ${hex}`}
                className="absolute inset-0 z-10 focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-white"
              />
              {shift > 0 && (
                <span key={shift} className="swatch-wipe" aria-hidden />
              )}
              <div className="relative z-20 flex h-full flex-col justify-between p-4">
                <div className="flex items-start justify-between">
                  <span
                    className="font-mono-codes text-xs font-medium opacity-90"
                    style={{ color: fg }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <button
                    onClick={() => {
                      const next = locked[i] ? {} : { ...locked, [i]: true };
                      setLocked(next);
                      track("color_selected", { index: String(i), locked: String(!locked[i]) });
                    }}
                    aria-label={locked[i] ? `Unlock color ${i + 1}` : `Lock color ${i + 1}`}
                    aria-pressed={locked[i]}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 bg-black/10 text-sm backdrop-blur-sm transition-colors hover:bg-black/20"
                    style={{ color: fg }}
                  >
                    {locked[i] ? (
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                    ) : (
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 9.9-1" />
                      </svg>
                    )}
                  </button>
                </div>

                <div className="space-y-0.5">
                  <p className="font-mono-codes text-lg font-semibold tracking-tight sm:text-xl" style={{ color: fg }}>
                    #{normalizeHex(hex)}
                  </p>
                  <p className="font-mono-codes text-[11px] opacity-80 sm:text-xs" style={{ color: fg }}>
                    rgb({details[i].rgb})
                  </p>
                  <p className="font-mono-codes text-[11px] opacity-60 sm:text-xs" style={{ color: fg }}>
                    hsl({details[i].hsl})
                  </p>
                </div>
              </div>

              {copied === i && (
                <span
                  className="absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 rounded-full px-3 py-1 text-xs font-semibold shadow-lg"
                  style={{
                    backgroundColor: fg,
                    color: `#${normalizeHex(hex)}`,
                  }}
                >
                  Copied
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => regenerate()}
            className="btn btn-primary"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12a9 9 0 1 1-2.64-6.36" />
              <path d="M21 3v6h-6" />
            </svg>
            Generate
          </button>
          <button
            onClick={copyAll}
            className="btn btn-secondary"
          >
            Copy palette
          </button>
          <Link
            href="/color-palette-generator"
            className="btn btn-secondary"
          >
            Full generator
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="eyebrow text-[var(--faint)]">Mode</span>
          <button
            onClick={cycleMode}
            className="chip capitalize"
          >
            {mode}
          </button>
          <button
            type="button"
            onClick={() => setAutoPlay((v) => !v)}
            aria-pressed={!autoPlay}
            aria-label={autoPlay ? "Pause auto-changing palette" : "Play auto-changing palette"}
            className="chip"
            title={autoPlay ? "Pause auto-changing palette" : "Play auto-changing palette"}
          >
            {autoPlay ? (
              <>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
                Pause
              </>
            ) : (
              <>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
                </svg>
                Play
              </>
            )}
          </button>
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-[var(--faint)]">
        Press <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 font-mono-codes text-[10px]">Space</kbd> to generate ·{" "}
        <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 font-mono-codes text-[10px]">R</kbd> to cycle mode
      </p>
    </div>
  );
}
