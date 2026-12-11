"use client";

import { useState } from "react";
import { textContrast } from "@/lib/color";

type MockupType = "ui" | "branding" | "card" | "mobile";

function UIMockup({ colors }: { colors: string[] }) {
  const primary = colors[0] || "3B82F6";
  const secondary = colors[1] || "8B5CF6";
  const accent = colors[2] || "EC4899";
  const bg = colors[3] || "F9FAFB";
  const text = colors[4] || "111827";

  return (
    <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800" style={{ background: `#${bg}` }}>
      <div className="p-4" style={{ background: `#${primary}` }}>
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold" style={{ color: textContrast(primary) }}>MyApp</span>
          <div className="flex gap-3">
            <span className="h-2 w-12 rounded" style={{ background: `${text}33` }} />
            <span className="h-2 w-16 rounded" style={{ background: `${text}33` }} />
          </div>
        </div>
      </div>
      <div className="p-4 space-y-3">
        <div className="h-3 w-3/4 rounded" style={{ background: `${text}22` }} />
        <div className="h-3 w-1/2 rounded" style={{ background: `${text}15` }} />
        <div className="flex gap-2 mt-3">
          <span className="px-4 py-2 rounded-lg text-xs font-semibold" style={{ background: `#${secondary}`, color: textContrast(secondary) }}>Action</span>
          <span className="px-4 py-2 rounded-lg text-xs font-semibold border" style={{ borderColor: `#${primary}`, color: `#${primary}` }}>Cancel</span>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-lg p-3" style={{ background: i === 0 ? `#${accent}15` : `${text}08` }}>
              <div className="h-6 w-6 rounded-full mb-2" style={{ background: i === 0 ? `#${accent}` : `${text}20` }} />
              <div className="h-2 w-full rounded mb-1" style={{ background: `${text}15` }} />
              <div className="h-2 w-2/3 rounded" style={{ background: `${text}10` }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BrandingMockup({ colors }: { colors: string[] }) {
  const primary = colors[0] || "3B82F6";
  const secondary = colors[1] || "8B5CF6";
  const accent = colors[2] || "EC4899";

  return (
    <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
      <div className="p-8 text-center" style={{ background: `#${primary}` }}>
        <div className="mx-auto h-12 w-12 rounded-full mb-3 flex items-center justify-center text-lg font-bold" style={{ background: `${secondary}`, color: textContrast(secondary) }}>B</div>
        <p className="text-sm font-semibold" style={{ color: textContrast(primary) }}>Brand Name</p>
      </div>
      <div className="p-5 space-y-3">
        <div className="h-3 w-2/3 rounded mx-auto" style={{ background: "#e5e7eb" }} />
        <div className="flex justify-center gap-3 mt-4">
          <span className="px-5 py-2 rounded-full text-xs font-semibold" style={{ background: `#${accent}`, color: textContrast(accent) }}>Get Started</span>
          <span className="px-5 py-2 rounded-full text-xs font-semibold border border-zinc-200 dark:border-zinc-700">Learn More</span>
        </div>
        <div className="flex justify-center gap-4 mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
          {[primary, secondary, accent].map((c, i) => (
            <div key={i} className="text-center">
              <div className="h-8 w-8 rounded-lg mx-auto mb-1" style={{ background: `#${c}` }} />
              <span className="text-[9px] text-[var(--faint)]">#{c}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CardMockup({ colors }: { colors: string[] }) {
  const primary = colors[0] || "3B82F6";
  const secondary = colors[1] || "8B5CF6";
  const bg = colors[3] || "F9FAFB";

  return (
    <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800" style={{ background: `#${bg}` }}>
      <div className="h-28" style={{ background: `linear-gradient(135deg, #${primary}, #${secondary})` }} />
      <div className="p-4 -mt-6">
        <div className="rounded-xl bg-white dark:bg-zinc-900 p-4 shadow-sm border border-zinc-100 dark:border-zinc-800">
          <div className="h-10 w-10 rounded-full -mt-8 border-2 border-white dark:border-zinc-900 mb-3" style={{ background: `#${primary}` }} />
          <div className="h-3 w-1/2 rounded mb-2" style={{ background: "#e5e7eb" }} />
          <div className="h-2 w-full rounded mb-1" style={{ background: "#f3f4f6" }} />
          <div className="h-2 w-3/4 rounded mb-3" style={{ background: "#f3f4f6" }} />
          <span className="px-4 py-1.5 rounded-lg text-xs font-semibold" style={{ background: `#${colors[2] || primary}`, color: textContrast(colors[2] || primary) }}>Follow</span>
        </div>
      </div>
    </div>
  );
}

function MobileMockup({ colors }: { colors: string[] }) {
  const primary = colors[0] || "3B82F6";
  const secondary = colors[1] || "8B5CF6";
  const accent = colors[2] || "EC4899";

  return (
    <div className="mx-auto max-w-[200px] rounded-[1.5rem] border-4 border-zinc-800 dark:border-zinc-700 bg-white dark:bg-zinc-950 overflow-hidden shadow-xl">
      <div className="h-5 flex items-center justify-center">
        <div className="h-1.5 w-12 rounded-full bg-zinc-300 dark:bg-zinc-600" />
      </div>
      <div className="px-3 pb-3 space-y-2">
        <div className="flex gap-1">
          {["Feed", "Discover", "Profile"].map((t, i) => (
            <span key={t} className="flex-1 text-center py-1.5 text-[8px] font-semibold rounded-lg" style={i === 0 ? { background: `#${primary}`, color: textContrast(primary) } : { color: "#9CA3AF" }}>{t}</span>
          ))}
        </div>
        <div className="rounded-lg p-3" style={{ background: `#${primary}10` }}>
          <div className="h-2 w-full rounded mb-1.5" style={{ background: `#${primary}30` }} />
          <div className="h-2 w-2/3 rounded mb-2" style={{ background: `#${primary}20` }} />
          <span className="inline-block px-2 py-0.5 rounded text-[7px] font-semibold" style={{ background: `#${accent}`, color: textContrast(accent) }}>Open</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="rounded-md p-2" style={{ background: i < 2 ? `#${secondary}12` : "#f9fafb" }}>
              <div className="h-4 w-full rounded mb-1" style={{ background: i < 2 ? `#${secondary}25` : "#e5e7eb" }} />
              <div className="h-1.5 w-3/4 rounded" style={{ background: i < 2 ? `#${secondary}15` : "#f3f4f6" }} />
            </div>
          ))}
        </div>
      </div>
      <div className="h-6 flex items-center justify-center gap-2">
        <div className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-600" />
        <div className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-600" />
        <div className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-600" />
      </div>
    </div>
  );
}

const MOCKUPS: { key: MockupType; label: string; Component: React.ComponentType<{ colors: string[] }> }[] = [
  { key: "ui", label: "Web UI", Component: UIMockup },
  { key: "branding", label: "Branding", Component: BrandingMockup },
  { key: "card", label: "Card", Component: CardMockup },
  { key: "mobile", label: "Mobile", Component: MobileMockup },
];

export function PaletteVisualizer({ colors }: { colors: string[] }) {
  const [active, setActive] = useState<MockupType>("ui");
  const Mockup = MOCKUPS.find((m) => m.key === active)?.Component || UIMockup;

  return (
    <section className="card p-5">
      <h3 className="mb-3 text-base font-semibold tracking-tight text-[var(--foreground)]">
        Palette preview
      </h3>
      <div className="mb-4 flex flex-wrap gap-1.5">
        {MOCKUPS.map((m) => (
          <button
            key={m.key}
            onClick={() => setActive(m.key)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              active === m.key
                ? "bg-[var(--primary)] text-white"
                : "bg-[var(--surface-soft)] text-[var(--muted)] hover:text-[var(--foreground)]"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
      <Mockup colors={colors} />
    </section>
  );
}
