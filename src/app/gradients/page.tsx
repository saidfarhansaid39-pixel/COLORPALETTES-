import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { ColorFamilyLinks, RelatedTools } from "@/components/related-links";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

const faqs = [
  { q: "How do I use these CSS gradients?", a: "Copy the CSS background value from a gradient card and paste it into your stylesheet. You can adjust the angle or color stops to fit your design." },
  { q: "Are these gradients free to use?", a: "Yes. The gradient color combinations and CSS values on this page are free to use in personal and commercial projects." },
  { q: "What is a CSS linear gradient?", a: "A linear gradient transitions colors along a straight line. In CSS, you set a direction (such as 135deg) and two or more color stops." },
];

export const metadata: Metadata = {
  title: "Free Gradient Browser ? Beautiful CSS Gradients",
  description: "Browse curated CSS gradients sorted by color and mood. Copy ready-to-use linear-gradient CSS for your website, app, or design project.",
  alternates: { canonical: `${SITE_URL}/gradients` },
  openGraph: {
    title: "Free Gradient Browser ? Beautiful CSS Gradients",
    description: "Browse curated CSS gradients sorted by color and mood. Copy ready-to-use CSS code.",
    url: `${SITE_URL}/gradients`,
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Gradient Browser ? Beautiful CSS Gradients",
    description: "Browse curated CSS gradients sorted by color and mood. Copy ready-to-use CSS code.",
  },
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
          #{from} ? #{to}
        </p>
      </div>
    </div>
  );
}

export default function GradientsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd data={breadcrumbJsonLd([{ name: "Gradients", href: "/gradients" }])} />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumbs items={[{ name: "Gradients", href: "/gradients" }]} />
      <PageHeader
        eyebrow="Gradient library"
        title="Beautiful CSS Gradients"
        description="Browse curated gradients sorted by color and mood. Each gradient includes ready-to-use CSS code ? copy and paste it into your project."
      />

      {CATEGORIES.map((cat) => (
        <section key={cat.name} className="mb-12">
          <h2 className="mb-4 font-display text-2xl font-bold tracking-tight text-[var(--foreground)]">{cat.name} gradients</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cat.gradients.map((g) => (
              <GradientCard key={g.label} {...g} />
            ))}
          </div>
        </section>
      ))}

      <div className="card mt-8 overflow-hidden px-6 py-6">
        <p className="text-base text-[var(--muted)]">
          Want to create a custom gradient?{" "}
          <Link href="/gradient-generator" className="font-medium text-[var(--foreground)] underline underline-offset-2 hover:text-[var(--link-hover)]">
            Use the gradient generator ?
          </Link>
        </p>
      </div>

      <section className="mt-12 max-w-3xl" aria-labelledby="gradients-faq">
        <h2 id="gradients-faq" className="mb-4 font-display text-2xl font-bold tracking-tight text-[var(--foreground)]">Frequently asked questions</h2>
        <div className="card divide-y divide-[var(--border)] overflow-hidden">
          {faqs.map((f) => (
            <div key={f.q} className="p-5">
              <h3 className="text-base font-semibold text-[var(--foreground)]">{f.q}</h3>
              <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <RelatedTools exclude="gradient-generator" />
      <ColorFamilyLinks />
    </div>
  );
}
