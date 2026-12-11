"use client";

import { useState } from "react";
import Link from "next/link";

export function ImageRecolor() {
  const [imageUrl, setImageUrl] = useState("");
  const [originalPalette, setOriginalPalette] = useState<string[]>([]);
  const [newPalette, setNewPalette] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const recolorImage = async () => {
    if (!imageUrl) return;
    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    // Mock recolor results
    setOriginalPalette(["#06B6D4", "#3B82F6", "#A855F7", "#EC4899"]);
    setNewPalette(["#FF5733", "#33C1FF", "#85FF33", "#FF33A8"]);
    setIsProcessing(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <label className="mb-2 block text-sm font-semibold text-[var(--foreground)]">
          Design Image URL
        </label>
        <input
          type="text"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="Enter image URL to recolor..."
          className="field h-12 px-4 text-base"
        />
        <button
          onClick={recolorImage}
          className="mt-3 btn btn-primary"
          disabled={isProcessing}
        >
          {isProcessing ? "Recoloring..." : "Recolor Artwork"}
        </button>
      </div>

      {originalPalette.length > 0 && newPalette.length > 0 && (
        <div>
          <h2 className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
            Before & After
          </h2>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="rounded-lg h-24 flex items-center justify-center" style={{ background: originalPalette[0] }}>
              <span className="font-mono text-sm font-semibold">{originalPalette[0]}</span>
            </div>
            <div className="rounded-lg h-24 flex items-center justify-center" style={{ background: newPalette[0] }}>
              <span className="font-mono text-sm font-semibold">{newPalette[0]}</span>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-3">
            <h3 className="mb-2 text-base font-semibold text-[var(--muted)]">Original Palette</h3>
            {originalPalette.map((hex) => (
              <div key={hex} className="rounded-lg h-8 flex items-center justify-center text-sm">
                <span className="text-[11px]">{hex}</span>
              </div>
            ))}
            <h3 className="mb-2 mt-6 text-base font-semibold text-[var(--muted)]">Recolored Palette</h3>
            {newPalette.map((hex) => (
              <div key={hex} className="rounded-lg h-8 flex items-center justify-center text-sm">
                <span className="text-[11px]">{hex}</span>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Link href="/color-palette-generator" className="btn btn-secondary">
              Generate new palette
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}