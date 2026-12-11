"use client";

import { useState } from "react";
import Link from "next/link";

export function FontGenerator() {
  const [color, setColor] = useState<string>("#3B82F6");
  const [fontSuggestions, setFontSuggestions] = useState<string[]>([
    "Inter",
    "Roboto",
    "Open Sans",
    "Lora",
  ]);
  const [selectedFont, setSelectedFont] = useState("");

  const generateFontPairs = () => {
    // Mock font pairing logic
    setSelectedFont(fontSuggestions[Math.floor(Math.random() * fontSuggestions.length)]);
  };

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <label className="mb-2 block text-sm font-semibold text-[var(--foreground)]">
          Select a Color
        </label>
        <div className="grid grid-cols-2 gap-3">
          {["#3B82F6", "#EC4899", "#10B981", "#F59E0B"].map((c) => (
            <div
              key={c}
              className={`flex h-12 cursor-pointer items-center justify-center rounded-lg border ${
                color === c ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]" : "border-[var(--border)] hover:border-[var(--primary)]"
              }`}
              onClick={() => setColor(c)}
            >
              <span className="font-mono text-[13px] font-semibold capitalize">{c}</span>
            </div>
          ))}
        </div>
      </div>

      {fontSuggestions.length > 0 && (
        <div>
          <h2 className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
            Font Pairings for {color}
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {fontSuggestions.map((font, i) => (
              <div
                key={i}
                className={`rounded-lg border border-[var(--border)] p-3 transition-colors hover:border-[var(--primary)] ${selectedFont === font ? "bg-[var(--primary-soft)] text-[var(--primary)]" : ""}`}
                onClick={() => setSelectedFont(font)}
              >
                <span className="text-base font-semibold">{font}</span>
              </div>
            ))}
          </div>
          {selectedFont && (
            <div className="mt-4 rounded-lg border border-[var(--border)] p-4">
              <h3 className="mb-2 text-base font-semibold text-[var(--foreground)]">
                Recommended: {selectedFont}
              </h3>
              <p className="text-base text-[var(--muted)]">
                This font pairs beautifully with {color} for your design projects.
              </p>
              <Link href="/create" className="text-primary hover:underline">
                Start a new design →
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}