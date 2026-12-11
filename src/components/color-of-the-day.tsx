"use client";

import { useState } from "react";
import { textContrast, hexToHsl } from "@/lib/color";

function dateToSeed(d: Date): number {
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}

function seededRandom(seed: number): string {
  let a = seed >>> 0;
  const next = () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const h = Math.round(next() * 360);
  const s = 55 + Math.round(next() * 40);
  const l = 40 + Math.round(next() * 25);
  
  const c = (1 - Math.abs(2 * (l / 100) - 1)) * (s / 100);
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l / 100 - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  
  const toHex = (v: number) => Math.max(0, Math.min(255, Math.round((v + m) * 255))).toString(16).padStart(2, "0").toUpperCase();
  return `${toHex(r)}${toHex(g)}${toHex(b)}`;
}

const MOODS: Record<string, string[]> = {
  red: ["energetic", "bold", "passionate"],
  orange: ["warm", "creative", "vibrant"],
  yellow: ["cheerful", "optimistic", "bright"],
  green: ["fresh", "natural", "calming"],
  blue: ["serene", "trustworthy", "deep"],
  purple: ["luxurious", "mysterious", "elegant"],
  pink: ["playful", "romantic", "soft"],
};

function getMood(hue: number): string {
  const key = hue < 15 ? "red" : hue < 45 ? "orange" : hue < 70 ? "yellow" : hue < 160 ? "green" : hue < 260 ? "blue" : hue < 300 ? "purple" : "pink";
  const moods = MOODS[key] || ["unique"];
  return moods[Math.floor(hue / 360 * moods.length) % moods.length];
}

function getTodayState() {
  const today = new Date();
  return {
    dateStr: today.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
    hex: seededRandom(dateToSeed(today)),
  };
}

export function ColorOfTheDay() {
  const [{ dateStr, hex }] = useState(getTodayState);

  const hsl = hexToHsl(hex);
  const fg = textContrast(hex);
  const mood = hsl ? getMood(hsl.h) : "unique";

  return (
    <a
      href={`/color/hex/${hex.toLowerCase()}`}
      className="card card-hover group flex flex-col overflow-hidden sm:flex-row"
    >
      <div className="flex h-36 items-end p-5 sm:h-auto sm:w-56 sm:shrink-0" style={{ backgroundColor: `#${hex}` }}>
        <p className="text-xs font-semibold opacity-70" style={{ color: fg }}>{dateStr}</p>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-3 p-5 sm:p-6">
        <p className="section-label">Color of the day</p>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-mono-codes text-lg font-bold text-[var(--foreground)]">#{hex}</p>
            <p className="text-xs capitalize text-[var(--muted)]">{mood} tone</p>
          </div>
          <span
            className="inline-block h-8 w-8 rounded-full ring-1 ring-[var(--border)]"
            style={{ backgroundColor: `#${hex}` }}
          />
        </div>
        <p className="text-sm text-[var(--muted)]">
          A fresh color pick for today — explore its shades, tints and matching palettes.
        </p>
      </div>
    </a>
  );
}
