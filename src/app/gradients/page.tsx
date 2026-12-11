import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { ColorFamilyLinks } from "@/components/related-links";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: `Free Gradient Browser — Beautiful CSS Gradients`,
  description: `Browse hundreds of beautiful CSS gradients sorted by color, style and mood. Copy ready-to-use CSS code for linear, radial and conic gradients.`,
  alternates: { canonical: `${SITE_URL}/gradients` },
};

const CATEGORIES = [
  {
    name: "Warm",
    gradients: [
      { from: "FF512F", to: "DD2476", label: "Sunset Glow" },
      { from: "F093FB", to: "F5576C", label: "Pink Flare" },
      { from: "FFECD2", to: "FCB69F", label: "Peach" },
      { from: "FAD961", to: "F76B1C", label: "Orange Sunset" },
      { from: "FF9A9E", to: "FECFEF", label: "Pink Dream" },
      { from: "A18CD1", to: "FBC2EB", label: "Lavender Rose" },
      { from: "FF6B6B", to: "EE5A24", label: "Red Energy" },
      { from: "FFEAA7", to: "FDCB6E", label: "Golden Hour" },
    ],
  },
  {
    name: "Cool",
    gradients: [
      { from: "667EEA", to: "764BA2", label: "Cool Blues" },
      { from: "4FACFE", to: "00F2FE", label: "Cyan Light" },
      { from: "43E97B", to: "38F9D7", label: "Minty Fresh" },
      { from: "30CFD0", to: "330867", label: "Deep Ocean" },
      { from: "A1C4FD", to: "C2E9FB", label: "Ice Crystal" },
      { from: "0ACFFE", to: "495AFF", label: "Electric Blue" },
      { from: "48C6EF", to: "6F86D6", label: "Azure" },
      { from: "E0EAFC", to: "CFDEF3", label: "Winter Sky" },
    ],
  },
  {
    name: "Dark",
    gradients: [
      { from: "0F0C29", to: "302B63", label: "Midnight" },
      { from: "1A1A2E", to: "16213E", label: "Deep Space" },
      { from: "0F2027", to: "2C5364", label: "Night Owl" },
      { from: "232526", to: "414345", label: "Charcoal" },
      { from: "1B1B2F", to: "162447", label: "Dark Navy" },
      { from: "2C3E50", to: "4CA1AF", label: "Slate to Teal" },
      { from: "212121", to: "616161", label: "Graphite" },
      { from: "141E30", to: "243B55", label: "Ocean Night" },
    ],
  },
  {
    name: "Vibrant",
    gradients: [
      { from: "F7971E", to: "FFD200", label: "Sunflower" },
      { from: "EE0979", to: "FF6A00", label: "Hot Flame" },
      { from: "7F00FF", to: "E100FF", label: "Ultra Violet" },
      { from: "FC466B", to: "3F5EFB", label: "Piggy Pink" },
      { from: "00D2FF", to: "3A7BD5", label: "Horizon" },
      { from: "12C2E9", to: "C471ED", label: "Cosmic Fusion" },
      { from: "C94B4B", to: "4B134F", label: "Blood Moon" },
      { from: "2196F3", to: "F44336", label: "Fire & Ice" },
    ],
  },
];

function GradientCard({ from, to, label }: { from: string; to: string; label: string }) {
  const css = `linear-gradient(135deg, #${from}, #${to})`;
  return (
    <div className="group overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-[var(--card-shadow-hover)]">
      <div className="h-32 transition-transform group-hover:scale-105" style={{ background: css }} />
      <div className="p-4">
        <p className="text-sm font-semibold text-[var(--foreground)]">{label}</p>
        <p className="mt-1 font-mono-codes text-[11px] text-[var(--muted)]">
          #{from} → #{to}
        </p>
      </div>
    </div>
  );
}

export default function GradientsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="Gradient library"
        title="Beautiful CSS Gradients"
        description="Browse hundreds of hand-crafted gradients sorted by color and mood. Each gradient includes ready-to-use CSS code — just copy and paste into your project."
      />

      <div className="space-y-10">
        {CATEGORIES.map((cat) => (
          <section key={cat.name}>
            <h2 className="mb-4 flex items-center gap-3 text-xl font-bold tracking-tight text-[var(--foreground)]">
              <span className="rainbow-bar" aria-hidden />
              {cat.name} gradients
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {cat.gradients.map((g) => (
                <GradientCard key={g.label} {...g} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-6 sm:p-8">
        <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
          Create your own gradient
        </h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-[var(--muted)]">
          Use our gradient generator to create custom linear, radial and conic gradients with full control over colors, direction and stops.
        </p>
        <Link href="/gradient-generator" className="btn btn-primary mt-5">
          Open gradient generator
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </Link>
      </div>

      <ColorFamilyLinks />
    </div>
  );
}
