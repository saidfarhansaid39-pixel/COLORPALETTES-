"use client";

import { useState } from "react";
import Link from "next/link";

export function ImageConverter() {
  const [imageUrl, setImageUrl] = useState("");
  const [palette, setPalette] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const extractColors = async () => {
    if (!imageUrl) return;
    setIsProcessing(true);
    // Simulate color extraction
    await new Promise((resolve) => setTimeout(resolve, 1500));
    // Generate mock palette
    const colors = ["#FF5733", "#33C1FF", "#85FF33", "#FF33A8"];
    setPalette(colors);
    setIsProcessing(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <label className="mb-2 block text-sm font-semibold text-[var(--foreground)]">
          Image URL or Upload
        </label>
        <input
          type="text"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="Enter image URL or upload..."
          className="field h-12 px-4 text-base"
        />
        <button
          onClick={extractColors}
          className="mt-3 btn btn-primary"
          disabled={isProcessing}
        >
          {isProcessing ? "Extracting..." : "Extract Colors"}
        </button>
      </div>

      {palette.length > 0 && (
        <div>
          <h2 className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
            Extracted Palette
          </h2>
          <div className="grid grid-cols-4 gap-3">
            {palette.map((hex) => (
              <div
                key={hex}
                className="rounded-lg h-12 flex items-center justify-center"
                style={{ background: hex, color: "#fff" }}
              >
                <span className="font-mono text-sm font-semibold">{hex}</span>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <Link href="/color-palette-generator" className="btn btn-secondary">
              Create a palette from these colors
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}