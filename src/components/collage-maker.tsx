"use client";

import { useState } from "react";
import Link from "next/link";

export function CollageMaker() {
  const [palettes, setPalettes] = useState<Array<{ name: string; hex: string }>>([
    { name: "Palette 1", hex: "#FF5733" },
    { name: "Palette 2", hex: "#33C1FF" },
    { name: "Palette 3", hex: "#85FF33" },
  ]);
  const [selected, setSelected] = useState<number[]>([]);

  const generateCollage = () => {
    if (selected.length < 2) return;
    // Generate collage logic
    alert(`Creating collage with ${selected.length} palettes!`);
  };

  return (
    <div className="space-y-8">
      <div>
        <label className="mb-2 block text-sm font-semibold text-[var(--foreground)]">
          Select Palettes for Collage
        </label>
        <div className="grid grid-cols-3 gap-3">
          {palettes.map((p, i) => (
            <div
              key={i}
              className={`flex h-16 cursor-pointer items-center justify-center rounded-lg border-2 ${
                selected.includes(i)
                  ? "border-[var(--primary)] bg-[var(--primary-soft)]"
                  : "border-[var(--border)] bg-[var(--surface-soft)]"
              }`}
              onClick={() => setSelected((prev) => prev.includes(i) ? prev.filter((idx) => idx !== i) : [...prev, i])}
            >
              <span className="font-mono text-sm font-semibold">{p.hex}</span>
              <span className="ml-2 truncate">{p.name}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Select 2+ palettes to create a collage
        </p>
      </div>

      {selected.length >= 2 && (
        <div>
          <h2 className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
            Your Collage
          </h2>
          <p className="text-base text-[var(--muted)]">
            Creating collage with {selected.length} selected palettes...
          </p>
          <button
            onClick={generateCollage}
            className="btn btn-primary mt-4"
          >
            Generate Collage →
          </button>
          <Link href="/palettes" className="mt-2 inline-block text-base text-[var(--primary)] underline">
            Browse palettes →
          </Link>
        </div>
      )}
    </div>
  );
}