"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { contrastRatio, normalizeHex } from "@/lib/color";
import {
  BRANDING_PREVIEWS,
  WEBSITE_PREVIEWS,
  buildPreviewTheme,
  defaultWebsitePreview,
  type BrandingPreviewKey,
  type PreviewMode,
  type PreviewTheme,
  type WebsitePreviewKey,
} from "@/lib/design-previews";

export type DesignPreviewPalette = {
  name: string;
  colors: string[];
  href?: string;
};

type DesignPreviewProps = {
  name: string;
  colors: string[];
  href?: string;
  palettes?: DesignPreviewPalette[];
  defaultTemplate?: WebsitePreviewKey;
  heading?: string;
  description?: string;
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function MiniNav({
  theme,
  brand,
  links,
  cta,
  serif = false,
}: {
  theme: PreviewTheme;
  brand: string;
  links: string[];
  cta: string;
  serif?: boolean;
}) {
  return (
    <div
      className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6"
      style={{ borderBottom: `1px solid ${theme.border}` }}
    >
      <span
        className="text-[13px] font-bold tracking-tight sm:text-sm"
        style={{ color: theme.text, fontFamily: serif ? "Georgia, 'Times New Roman', serif" : undefined }}
      >
        {brand}
      </span>
      <div className="hidden items-center gap-4 text-[10px] font-medium sm:flex" style={{ color: theme.muted }}>
        {links.map((link) => (
          <span key={link}>{link}</span>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <span className="hidden text-[10px] font-medium sm:inline" style={{ color: theme.muted }}>
          Sign in
        </span>
        <span
          className="rounded-md px-2.5 py-1.5 text-[10px] font-semibold"
          style={{ backgroundColor: theme.primary, color: theme.primaryForeground }}
        >
          {cta}
        </span>
        <span className="text-[13px] sm:hidden" style={{ color: theme.muted }} aria-hidden>
          ☰
        </span>
      </div>
    </div>
  );
}

function MiniButton({
  theme,
  children,
  variant = "primary",
}: {
  theme: PreviewTheme;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "soft";
}) {
  const style =
    variant === "primary"
      ? { backgroundColor: theme.primary, color: theme.primaryForeground }
      : variant === "soft"
        ? { backgroundColor: theme.soft, color: theme.deep }
        : { border: `1px solid ${theme.border}`, color: theme.text };
  return (
    <span className="inline-flex items-center justify-center rounded-md px-3 py-1.5 text-[10px] font-semibold" style={style}>
      {children}
    </span>
  );
}

function MockLine({ width, color, height = 5 }: { width: string; color: string; height?: number }) {
  return <span className="block rounded-full" style={{ width, height, backgroundColor: color }} />;
}

function SaasPreview({ theme }: { theme: PreviewTheme }) {
  return (
    <div style={{ backgroundColor: theme.background }}>
      <MiniNav theme={theme} brand="Northstar" links={["Product", "Solutions", "Pricing", "Docs"]} cta="Start free" />
      <div className="grid gap-6 px-5 py-8 sm:px-7 md:grid-cols-[1.05fr_0.95fr] md:items-center">
        <div>
          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-semibold"
            style={{ backgroundColor: theme.soft, color: theme.deep, borderColor: theme.border }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: theme.accent }} />
            New · AI workflows for product teams
          </span>
          <h3 className="mt-4 max-w-md text-3xl font-extrabold leading-[1.04] tracking-tight sm:text-[2.1rem]">
            Ship better products,
            <br />
            <span style={{ color: theme.primary }}>without the busywork.</span>
          </h3>
          <p className="mt-4 max-w-sm text-[12px] leading-relaxed sm:text-[13px]" style={{ color: theme.muted }}>
            One workspace for planning, building and launching. Give every team a clear view of what matters next.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <MiniButton theme={theme}>Start free trial</MiniButton>
            <MiniButton theme={theme} variant="outline">Book a demo</MiniButton>
          </div>
          <div className="mt-5 flex items-center gap-3">
            <div className="flex -space-x-1.5">
              {[theme.primary, theme.accent, theme.deep, theme.muted].map((color, i) => (
                <span key={i} className="h-6 w-6 rounded-full border-2" style={{ backgroundColor: color, borderColor: theme.background }} />
              ))}
            </div>
            <p className="text-[9px] font-medium" style={{ color: theme.muted }}>
              Trusted by 4,000+ product teams
            </p>
          </div>
        </div>
        <div className="rounded-2xl border p-3 shadow-sm" style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
          <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: theme.border }}>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg text-[10px] font-black" style={{ backgroundColor: theme.primary, color: theme.primaryForeground }}>N</span>
              <div>
                <p className="text-[10px] font-bold">Growth dashboard</p>
                <p className="text-[8px]" style={{ color: theme.muted }}>Weekly performance</p>
              </div>
            </div>
            <span className="rounded-full px-2 py-1 text-[8px] font-semibold" style={{ backgroundColor: theme.soft, color: theme.deep }}>
              Live
            </span>
          </div>
          <div className="mt-3 grid grid-cols-[1.35fr_0.65fr] gap-3">
            <div className="rounded-xl p-3" style={{ backgroundColor: theme.background }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[8px]" style={{ color: theme.muted }}>Revenue</p>
                  <p className="text-sm font-extrabold">$48,290</p>
                </div>
                <span className="rounded-full px-2 py-0.5 text-[8px] font-bold" style={{ backgroundColor: theme.soft, color: theme.deep }}>+24%</span>
              </div>
              <div className="mt-4 flex h-24 items-end gap-1.5">
                {[44, 60, 46, 76, 58, 88, 70, 96, 82].map((height, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-t-md"
                    style={{
                      height: `${height}%`,
                      background: i === 7 ? `linear-gradient(180deg, ${theme.accent}, ${theme.primary})` : i % 2 === 0 ? theme.primary : theme.soft,
                      opacity: i === 7 ? 1 : 0.85,
                    }}
                  />
                ))}
              </div>
              <div className="mt-2 flex justify-between text-[7px]" style={{ color: theme.muted }}>
                <span>Mon</span><span>Wed</span><span>Fri</span><span>Sun</span>
              </div>
            </div>
            <div className="space-y-2">
              {[
                ["Active users", "2,840", theme.primary],
                ["Conversion", "4.3%", theme.accent],
                ["Tasks done", "128", theme.deep],
              ].map(([label, value, color]) => (
                <div key={label} className="rounded-xl border p-2.5" style={{ backgroundColor: theme.surfaceStrong, borderColor: theme.border }}>
                  <div className="flex items-center justify-between">
                    <span className="block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color as string }} />
                    <span className="text-[8px] font-bold">{value}</span>
                  </div>
                  <p className="mt-2 text-[8px] font-medium" style={{ color: theme.muted }}>{label}</p>
                  <div className="mt-1.5 h-1 rounded-full" style={{ backgroundColor: theme.border }}>
                    <div className="h-full rounded-full" style={{ width: value === "2,840" ? "72%" : value === "4.3%" ? "43%" : "86%", backgroundColor: color as string }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 border-t px-5 py-4 sm:px-7" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
        {[
          ["12k+", "active teams"],
          ["99.99%", "uptime"],
          ["4.9/5", "customer rating"],
        ].map(([value, label]) => (
          <div key={label}>
            <p className="text-sm font-extrabold sm:text-base" style={{ color: theme.text }}>{value}</p>
            <p className="mt-0.5 text-[9px]" style={{ color: theme.muted }}>{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function RestaurantPreview({ theme }: { theme: PreviewTheme }) {
  return (
    <div style={{ backgroundColor: theme.background }}>
      <MiniNav theme={theme} brand="Olea" links={["Menu", "Our story", "Private dining"]} cta="Reserve" serif />
      <div className="grid gap-6 px-5 py-8 sm:px-7 md:grid-cols-[1fr_0.95fr] md:items-center">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.24em]" style={{ color: theme.primary }}>
            Coastal kitchen · Est. 2018
          </p>
          <h3 className="mt-4 text-3xl font-normal leading-[1.02] tracking-tight sm:text-[2.5rem]" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
            Seasonal plates,
            <br />
            slow evenings.
          </h3>
          <p className="mt-4 max-w-sm text-[12px] leading-relaxed" style={{ color: theme.muted }}>
            A neighbourhood table serving bright, produce-led food and wine poured with generosity.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <MiniButton theme={theme}>Book a table</MiniButton>
            <span className="text-[10px] font-semibold underline decoration-1 underline-offset-4" style={{ color: theme.muted }}>View menu</span>
          </div>
          <div className="mt-6 flex items-center gap-3 text-[9px]" style={{ color: theme.muted }}>
            <span className="h-px w-10" style={{ backgroundColor: theme.primary }} />
            Tuesday – Sunday · 5pm til late · Brooklyn
          </div>
        </div>
        <div className="relative min-h-[240px] overflow-hidden rounded-2xl" style={{ background: `linear-gradient(145deg, ${theme.primary}, ${theme.accent})` }}>
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full" style={{ backgroundColor: theme.surface, opacity: 0.14 }} />
          <div className="absolute left-8 top-8 h-24 w-24 rounded-full border" style={{ borderColor: theme.accentForeground, opacity: 0.35 }} />
          <div className="absolute right-8 top-8 rounded-full border px-3 py-1 text-[8px] font-semibold uppercase tracking-[0.18em]" style={{ borderColor: theme.accentForeground, color: theme.accentForeground, opacity: 0.9 }}>
            Chef&apos;s pick
          </div>
          <div className="absolute bottom-5 left-5 right-5 rounded-2xl border p-4 shadow-sm" style={{ backgroundColor: theme.surface, color: theme.text, borderColor: theme.border }}>
            <div className="flex items-center gap-3">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-lg" style={{ background: `linear-gradient(180deg, ${theme.soft}, ${theme.accent})`, color: theme.deep }} aria-hidden>
                ✦
              </span>
              <div className="min-w-0">
                <p className="text-[12px] font-bold">Charred leek &amp; hazelnut</p>
                <p className="mt-0.5 text-[9px] leading-relaxed" style={{ color: theme.muted }}>Brown butter, lemon, aged pecorino</p>
                <div className="mt-2 flex items-center gap-2 text-[8px]" style={{ color: theme.muted }}>
                  <span style={{ color: theme.primary }}>★★★★★</span>
                  <span>House favourite</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-5 mb-6 grid gap-3 rounded-2xl border p-4 sm:mx-7 sm:grid-cols-3" style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
        {[
          ["Burrata", "heirloom tomato, basil oil", "14"],
          ["Hand-cut pasta", "brown shrimp, chilli, lemon", "24"],
          ["Olive oil cake", "crème fraîche, local honey", "11"],
        ].map(([name, description, price], i) => (
          <div key={name} className="flex items-start justify-between gap-3 rounded-xl p-2 sm:block" style={{ backgroundColor: i === 1 ? theme.background : "transparent" }}>
            <div>
              <p className="text-[8px] font-semibold uppercase tracking-[0.16em]" style={{ color: theme.primary }}>0{i + 1}</p>
              <p className="mt-1 text-[11px] font-bold">{name}</p>
              <p className="mt-1 text-[8px] leading-relaxed" style={{ color: theme.muted }}>{description}</p>
            </div>
            <p className="mt-2 text-[11px] font-semibold" style={{ color: theme.primary }}>${price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function LuxuryPreview({ theme }: { theme: PreviewTheme }) {
  return (
    <div style={{ backgroundColor: theme.background, fontFamily: "Georgia, 'Times New Roman', serif" }}>
      <div className="flex items-center justify-between border-b px-5 py-2 text-[8px] uppercase tracking-[0.24em] sm:px-7" style={{ borderColor: theme.border, color: theme.muted }}>
        <span>Complimentary shipping worldwide</span>
        <span className="hidden sm:inline">Client services</span>
      </div>
      <div className="flex items-center justify-between border-b px-5 py-4 sm:px-7" style={{ borderColor: theme.border }}>
        <span className="text-xl tracking-[0.22em]">MAISON</span>
        <div className="hidden items-center gap-6 text-[9px] uppercase tracking-[0.2em] sm:flex" style={{ color: theme.muted }}>
          <span>Collections</span><span>Atelier</span><span>Journal</span><span>Maison</span>
        </div>
        <span className="text-[9px] uppercase tracking-[0.2em]" style={{ color: theme.muted }}>Search · Bag (0)</span>
      </div>
      <div className="grid gap-6 px-5 py-9 sm:px-7 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <div>
          <p className="text-[9px] uppercase tracking-[0.28em]" style={{ color: theme.primary }}>The winter edit</p>
          <h3 className="mt-4 text-4xl font-normal leading-[0.98] tracking-tight sm:text-5xl">Quietly<br />exceptional.</h3>
          <p className="mt-5 max-w-xs text-[12px] leading-relaxed" style={{ color: theme.muted, fontFamily: "Inter, system-ui, sans-serif" }}>
            Considered objects for the modern interior. Made in small batches, designed to be kept.
          </p>
          <div className="mt-6 inline-flex items-center gap-3 border-b pb-1 text-[10px] uppercase tracking-[0.18em]" style={{ borderColor: theme.primary, color: theme.text }}>
            Discover the collection <span aria-hidden>→</span>
          </div>
        </div>
        <div className="relative min-h-[260px] overflow-hidden rounded-sm" style={{ background: `linear-gradient(160deg, ${theme.primary}, ${theme.deep})` }}>
          <div className="absolute inset-6 border" style={{ borderColor: theme.accentForeground, opacity: 0.35 }} />
          <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border" style={{ borderColor: theme.accentForeground, opacity: 0.65 }} />
          <div className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ backgroundColor: theme.accent, opacity: 0.85 }} />
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-[8px] uppercase tracking-[0.2em]" style={{ color: theme.accentForeground }}>
            <span>Object no. 04</span><span>Edition of 50</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 border-t px-5 py-6 sm:px-7" style={{ borderColor: theme.border }}>
        {[
          ["The vase", "Hand-thrown stoneware", "240"],
          ["The throw", "Undyed alpaca wool", "180"],
          ["The tray", "Solid oak, oiled", "120"],
        ].map(([name, description, price]) => (
          <div key={name}>
            <div className="relative h-24 overflow-hidden rounded-sm" style={{ backgroundColor: theme.surfaceStrong }}>
              <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent, ${theme.background}55)` }} />
              <div className="absolute bottom-2 left-2 h-8 w-8 rounded-full border" style={{ borderColor: theme.primary, opacity: 0.35 }} />
            </div>
            <p className="mt-3 text-[11px]">{name}</p>
            <p className="mt-0.5 text-[8px]" style={{ color: theme.muted, fontFamily: "Inter, system-ui, sans-serif" }}>{description}</p>
            <p className="mt-1.5 text-[10px]" style={{ color: theme.primary }}>${price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function EcommercePreview({ theme }: { theme: PreviewTheme }) {
  return (
    <div style={{ backgroundColor: theme.background }}>
      <div className="px-5 py-2 text-center text-[8px] font-semibold uppercase tracking-[0.18em] sm:px-7" style={{ backgroundColor: theme.accent, color: theme.accentForeground }}>
        Free delivery on orders over $75 · Returns extended to 60 days
      </div>
      <MiniNav theme={theme} brand="Lumen" links={["New in", "Women", "Men", "Objects"]} cta="Bag (2)" />
      <div className="grid gap-6 px-5 py-7 sm:px-7 md:grid-cols-[0.85fr_1.15fr] md:items-center">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em]" style={{ color: theme.primary }}>New season</p>
          <h3 className="mt-3 text-3xl font-extrabold leading-[1.02] tracking-tight sm:text-4xl">Everyday<br />essentials.</h3>
          <p className="mt-3 max-w-xs text-[12px] leading-relaxed" style={{ color: theme.muted }}>
            Considered pieces in a palette made for layering. Designed to wear together, season after season.
          </p>
          <div className="mt-5 flex gap-2.5">
            <MiniButton theme={theme}>Shop new in</MiniButton>
            <MiniButton theme={theme} variant="outline">View lookbook</MiniButton>
          </div>
          <div className="mt-5 flex gap-4 text-[9px]" style={{ color: theme.muted }}>
            <span>★ 4.9 average</span><span>2,400+ reviews</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {[
            ["Ribbed knit", "88", theme.primary, "Bestseller"],
            ["Relaxed pant", "72", theme.accent, "New"],
            ["Canvas tote", "48", theme.deep, "Low stock"],
          ].map(([name, price, color, tag]) => (
            <div key={name} className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="relative h-28" style={{ background: `linear-gradient(180deg, ${color as string}, ${theme.surfaceStrong})` }}>
                <span className="absolute left-2 top-2 rounded-full bg-white/90 px-1.5 py-0.5 text-[7px] font-semibold text-zinc-900">{tag}</span>
                <div className="absolute bottom-2 right-2 h-7 w-7 rounded-full bg-white/85" />
              </div>
              <div className="p-2.5">
                <p className="text-[9px] font-semibold">{name}</p>
                <div className="mt-1 flex items-center justify-between">
                  <p className="text-[10px] font-bold" style={{ color: theme.text }}>${price}</p>
                  <span className="text-[8px]" style={{ color: theme.accent }}>★★★★★</span>
                </div>
                <span className="mt-2 block rounded-md px-2 py-1.5 text-center text-[8px] font-semibold" style={{ backgroundColor: theme.primary, color: theme.primaryForeground }}>Add to bag</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-5 mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 sm:mx-7" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full text-[10px] font-bold" style={{ backgroundColor: theme.soft, color: theme.deep }}>%</span>
          <div>
            <p className="text-[10px] font-semibold">Members get more</p>
            <p className="text-[8px]" style={{ color: theme.muted }}>Early access, free alterations and 5% back.</p>
          </div>
        </div>
        <span className="rounded-full px-3 py-1.5 text-[8px] font-semibold" style={{ backgroundColor: theme.soft, color: theme.deep }}>Join free →</span>
      </div>
    </div>
  );
}

function BeautyPreview({ theme }: { theme: PreviewTheme }) {
  return (
    <div style={{ backgroundColor: theme.background }}>
      <MiniNav theme={theme} brand="Serein" links={["Shop", "Rituals", "Ingredients", "Journal"]} cta="Shop now" />
      <div className="grid gap-6 px-5 py-8 sm:px-7 md:grid-cols-[1fr_0.85fr] md:items-center">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.24em]" style={{ color: theme.primary }}>Skin, simplified</p>
          <h3 className="mt-3 text-3xl font-extrabold leading-[1.0] tracking-tight sm:text-4xl">A calmer<br /><span style={{ color: theme.accent }}>daily ritual.</span></h3>
          <p className="mt-4 max-w-sm text-[12px] leading-relaxed" style={{ color: theme.muted }}>Barrier-first formulas with clinically studied ingredients. Nothing extra, nothing missing.</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <MiniButton theme={theme}>Build your routine</MiniButton>
            <MiniButton theme={theme} variant="soft">Take the quiz</MiniButton>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[8px] font-medium" style={{ color: theme.muted }}>
            <span>Dermatologist tested</span><span>Fragrance free</span><span>Recyclable packaging</span>
          </div>
        </div>
        <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-[2rem]" style={{ background: `linear-gradient(160deg, ${theme.soft}, ${theme.surfaceStrong})` }}>
          <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full" style={{ backgroundColor: theme.accent, opacity: 0.18 }} />
          <div className="absolute left-5 top-5 rounded-full px-3 py-1 text-[8px] font-semibold shadow-sm" style={{ backgroundColor: theme.surface, color: theme.deep }}>Bestseller</div>
          <div className="flex flex-col items-center">
            <div className="h-6 w-12 rounded-t-xl" style={{ backgroundColor: theme.accent }} />
            <div className="h-32 w-20 rounded-b-[1.25rem] rounded-t-sm border shadow-sm" style={{ background: `linear-gradient(180deg, ${theme.primary}, ${theme.deep})`, borderColor: theme.border }} />
            <div className="mt-3 rounded-full bg-white/92 px-4 py-1.5 text-[8px] font-bold tracking-[0.14em] text-zinc-900 shadow-sm">SEREIN · 30ML</div>
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl px-3 py-2" style={{ backgroundColor: "rgba(255,255,255,0.72)", color: "#171717" }}>
            <span className="text-[8px] font-medium">Barrier repair serum</span>
            <span className="text-[10px] font-bold">$42</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 px-5 pb-7 sm:px-7">
        {[
          ["Cleanse", "Gentle gel wash", "24"],
          ["Hydrate", "Barrier serum", "42"],
          ["Protect", "Daily fluid SPF 50", "32"],
        ].map(([step, name, price], i) => (
          <div key={step} className="rounded-2xl border p-4" style={{ backgroundColor: i === 1 ? theme.soft : theme.surface, borderColor: theme.border }}>
            <span className="flex h-7 w-7 items-center justify-center rounded-full text-[8px] font-bold" style={{ backgroundColor: i === 1 ? theme.accent : theme.surfaceStrong, color: i === 1 ? theme.accentForeground : theme.deep }}>{i + 1}</span>
            <p className="mt-3 text-[10px] font-bold">{step}</p>
            <p className="mt-1 text-[8px]" style={{ color: theme.muted }}>{name}</p>
            <p className="mt-3 text-[10px] font-semibold" style={{ color: theme.primary }}>${price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PortfolioPreview({ theme }: { theme: PreviewTheme }) {
  return (
    <div style={{ backgroundColor: theme.background }}>
      <div className="flex items-center justify-between border-b px-5 py-4 sm:px-7" style={{ borderColor: theme.border }}>
        <span className="text-[11px] font-bold uppercase tracking-[0.2em]">Avery Cole</span>
        <div className="flex items-center gap-4 text-[9px] font-medium" style={{ color: theme.muted }}>
          <span>Work</span><span>About</span><span>Journal</span>
          <span className="rounded-full px-3 py-1.5" style={{ backgroundColor: theme.primary, color: theme.primaryForeground }}>Contact</span>
        </div>
      </div>
      <div className="px-5 py-10 sm:px-7">
        <p className="text-[9px] font-semibold uppercase tracking-[0.22em]" style={{ color: theme.primary }}>Independent designer · Brooklyn</p>
        <h3 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl">
          I design identities<br />that feel <span style={{ color: theme.accent }}>inevitable.</span>
        </h3>
        <p className="mt-5 max-w-md text-[12px] leading-relaxed" style={{ color: theme.muted }}>Brand systems, editorial direction and digital experiences for culture-led businesses.</p>
      </div>
      <div className="grid gap-3 px-5 pb-7 sm:grid-cols-[1.25fr_0.75fr] sm:px-7">
        <div className="relative min-h-[210px] overflow-hidden rounded-2xl p-5" style={{ background: `linear-gradient(145deg, ${theme.primary}, ${theme.deep})`, color: theme.primaryForeground }}>
          <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full" style={{ backgroundColor: theme.accent, opacity: 0.55 }} />
          <div className="absolute right-6 top-6 h-16 w-16 rounded-full border" style={{ borderColor: theme.primaryForeground, opacity: 0.25 }} />
          <p className="text-[8px] font-semibold uppercase tracking-[0.2em] opacity-80">Selected work · 2026</p>
          <p className="mt-16 max-w-[14rem] text-3xl font-extrabold leading-none tracking-tight">Field Notes</p>
          <p className="mt-2 text-[10px] opacity-85">Editorial identity for a slow travel journal.</p>
          <span className="absolute bottom-5 right-5 text-[10px] font-semibold">View case study →</span>
        </div>
        <div className="grid gap-3">
          {[
            ["Morrow", "Hospitality brand", `linear-gradient(160deg, ${theme.accent}, ${theme.primary})`, theme.accentForeground],
            ["Common Ground", "Retail packaging", theme.surfaceStrong, theme.text],
          ].map(([title, subtitle, bg, color]) => (
            <div key={title} className="relative overflow-hidden rounded-2xl border p-4" style={{ background: bg as string, color: color as string, borderColor: theme.border }}>
              <p className="text-[8px] font-semibold uppercase tracking-[0.18em] opacity-75">{subtitle}</p>
              <p className="mt-10 text-xl font-extrabold tracking-tight">{title}</p>
              <span className="absolute bottom-4 right-4 text-[10px]">↗</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AgencyPreview({ theme }: { theme: PreviewTheme }) {
  return (
    <div style={{ backgroundColor: theme.background }}>
      <MiniNav theme={theme} brand="FRAME*" links={["Work", "Services", "Studio", "Journal"]} cta="Start a project" />
      <div className="px-5 py-9 sm:px-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.22em]" style={{ color: theme.primary }}>Independent creative studio</p>
            <h3 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[0.9] tracking-tight sm:text-6xl">We build brands<br />that <span style={{ color: theme.accent }}>move.</span></h3>
          </div>
          <p className="max-w-[13rem] text-[11px] leading-relaxed" style={{ color: theme.muted }}>Strategy, identity and digital for ambitious teams. From first sketch to launch day.</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <MiniButton theme={theme}>View our work</MiniButton>
          <MiniButton theme={theme} variant="outline">Book an intro call</MiniButton>
        </div>
      </div>
      <div className="mx-5 grid gap-3 rounded-2xl border p-3 sm:mx-7 sm:grid-cols-3" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
        {[
          ["01", "Brand strategy", "Positioning, naming, messaging"],
          ["02", "Visual identity", "Logo systems, type, art direction"],
          ["03", "Digital product", "Websites, campaigns, experiences"],
        ].map(([number, title, text], i) => (
          <div key={title} className="rounded-xl p-4" style={{ backgroundColor: i === 1 ? theme.soft : theme.background }}>
            <span className="text-[9px] font-bold" style={{ color: theme.primary }}>{number}</span>
            <p className="mt-3 text-[11px] font-bold">{title}</p>
            <p className="mt-1.5 text-[8px] leading-relaxed" style={{ color: theme.muted }}>{text}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 grid gap-3 px-5 pb-7 sm:grid-cols-3 sm:px-7">
        {[
          ["Aster", "Brand identity", `linear-gradient(160deg, ${theme.primary}, ${theme.deep})`, theme.primaryForeground],
          ["Northline", "Digital platform", `linear-gradient(160deg, ${theme.accent}, ${theme.primary})`, theme.accentForeground],
          ["Common", "Campaign system", theme.surfaceStrong, theme.text],
        ].map(([name, type, bg, color]) => (
          <div key={name} className="relative min-h-[120px] overflow-hidden rounded-2xl border p-4" style={{ background: bg as string, color: color as string, borderColor: theme.border }}>
            <p className="text-[8px] uppercase tracking-[0.18em] opacity-75">{type}</p>
            <p className="mt-10 text-lg font-extrabold tracking-tight">{name}</p>
            <span className="absolute bottom-4 right-4 text-[10px]">↗</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ModernBusinessPreview({ theme }: { theme: PreviewTheme }) {
  return (
    <div style={{ backgroundColor: theme.background }}>
      <MiniNav theme={theme} brand="Meridian" links={["Solutions", "Industries", "Insights", "About"]} cta="Talk to us" />
      <div className="grid gap-6 px-5 py-8 sm:px-7 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em]" style={{ color: theme.primary }}>Business, built forward</p>
          <h3 className="mt-4 text-3xl font-extrabold leading-[1.04] tracking-tight sm:text-4xl">Clear thinking.<br />Better outcomes.</h3>
          <p className="mt-4 max-w-sm text-[12px] leading-relaxed" style={{ color: theme.muted }}>Advisory and operations for teams navigating change. Practical strategy, measurable progress.</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <MiniButton theme={theme}>Explore solutions</MiniButton>
            <MiniButton theme={theme} variant="outline">Our approach</MiniButton>
          </div>
          <div className="mt-6 flex items-center gap-4 text-[9px]" style={{ color: theme.muted }}>
            <span>Trusted by 500+ companies</span><span style={{ color: theme.primary }}>★ 4.9/5</span>
          </div>
        </div>
        <div className="rounded-2xl border p-4 shadow-sm" style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold">Quarterly outlook</p>
              <p className="text-[8px]" style={{ color: theme.muted }}>Performance overview</p>
            </div>
            <span className="rounded-full px-2.5 py-1 text-[8px] font-semibold" style={{ backgroundColor: theme.soft, color: theme.deep }}>Q4</span>
          </div>
          <div className="mt-4 space-y-3">
            {[
              ["Revenue growth", "84%", theme.primary],
              ["Operating margin", "62%", theme.accent],
              ["Client retention", "91%", theme.deep],
            ].map(([label, value, color]) => (
              <div key={label}>
                <div className="flex items-center justify-between text-[9px]">
                  <span style={{ color: theme.muted }}>{label}</span>
                  <span className="font-bold">{value}</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full" style={{ backgroundColor: theme.surfaceStrong }}>
                  <div className="h-full rounded-full" style={{ width: value as string, background: `linear-gradient(90deg, ${color as string}, ${theme.accent})` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between rounded-xl px-3 py-3" style={{ backgroundColor: theme.background }}>
            <div>
              <p className="text-[8px]" style={{ color: theme.muted }}>Client satisfaction</p>
              <p className="text-[10px] font-extrabold" style={{ color: theme.primary }}>4.9 / 5.0</p>
            </div>
            <div className="flex gap-1">
              {[1,2,3,4,5].map((n) => <span key={n} className="h-2 w-2 rounded-full" style={{ backgroundColor: n===5 ? theme.soft : theme.accent }} />)}
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 border-t px-5 py-6 sm:px-7" style={{ borderColor: theme.border }}>
        {[
          ["Strategy", "A clear path from ambition to action."],
          ["Operations", "Systems that keep momentum visible."],
          ["Advisory", "Senior support when it matters most."],
        ].map(([title, text], i) => (
          <div key={title} className="rounded-xl border p-4" style={{ borderColor: theme.border, backgroundColor: i === 0 ? theme.surface : "transparent" }}>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg text-[9px] font-bold" style={{ backgroundColor: theme.soft, color: theme.deep }}>0{i + 1}</span>
            <p className="mt-3 text-[10px] font-bold">{title}</p>
            <p className="mt-1.5 text-[8px] leading-relaxed" style={{ color: theme.muted }}>{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function WebsiteTemplate({
  template,
  theme,
}: {
  template: WebsitePreviewKey;
  theme: PreviewTheme;
}) {
  switch (template) {
    case "restaurant":
      return <RestaurantPreview theme={theme} />;
    case "luxury":
      return <LuxuryPreview theme={theme} />;
    case "ecommerce":
      return <EcommercePreview theme={theme} />;
    case "beauty":
      return <BeautyPreview theme={theme} />;
    case "portfolio":
      return <PortfolioPreview theme={theme} />;
    case "agency":
      return <AgencyPreview theme={theme} />;
    case "modern-business":
      return <ModernBusinessPreview theme={theme} />;
    case "saas":
    default:
      return <SaasPreview theme={theme} />;
  }
}

function BrandKitPreview({ theme, paletteName }: { theme: PreviewTheme; paletteName: string }) {
  return (
    <div className="p-5 sm:p-7" style={{ backgroundColor: theme.background }}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[8px] font-semibold uppercase tracking-[0.22em]" style={{ color: theme.primary }}>Brand identity system</p>
          <p className="mt-2 text-2xl font-extrabold tracking-tight">{paletteName}</p>
          <p className="mt-1 text-[10px]" style={{ color: theme.muted }}>A visual language built from your selected palette.</p>
        </div>
        <span className="rounded-full border px-3 py-1.5 text-[8px] font-semibold" style={{ borderColor: theme.border, color: theme.muted, backgroundColor: theme.surface }}>Visual system · v1.0</span>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-[1.25fr_0.75fr]">
        <div className="relative overflow-hidden rounded-2xl p-6" style={{ background: `linear-gradient(145deg, ${theme.inverse}, ${theme.deep})`, color: theme.inverseText }}>
          <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full" style={{ backgroundColor: theme.accent, opacity: 0.25 }} />
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl text-xl font-black shadow-sm" style={{ backgroundColor: theme.primary, color: theme.primaryForeground }}>{paletteName.slice(0, 1).toUpperCase()}</span>
            <div>
              <p className="text-xl font-extrabold tracking-tight">{paletteName}</p>
              <p className="text-[8px] uppercase tracking-[0.2em] opacity-70">Studio mark</p>
            </div>
          </div>
          <p className="mt-8 max-w-sm text-3xl font-extrabold leading-tight tracking-tight">Designed to be remembered.</p>
          <div className="mt-7 flex flex-wrap gap-2">
            <span className="rounded-full px-3 py-1 text-[8px] font-semibold" style={{ backgroundColor: theme.primary, color: theme.primaryForeground }}>Primary</span>
            <span className="rounded-full px-3 py-1 text-[8px] font-semibold" style={{ backgroundColor: theme.accent, color: theme.accentForeground }}>Accent</span>
            <span className="rounded-full border px-3 py-1 text-[8px] font-semibold" style={{ borderColor: "rgba(255,255,255,0.25)" }}>Neutral</span>
          </div>
        </div>
        <div className="grid gap-3">
          <div className="rounded-2xl border p-4" style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
            <p className="text-[8px] font-semibold uppercase tracking-[0.18em]" style={{ color: theme.muted }}>Typography</p>
            <p className="mt-3 text-3xl font-extrabold tracking-tight">Aa</p>
            <p className="mt-1 text-[9px] font-medium" style={{ color: theme.muted }}>Display / Inter Bold</p>
            <p className="mt-3 text-[10px] leading-relaxed">The quick brown fox jumps over the lazy dog.</p>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[theme.primary, theme.accent, theme.deep, theme.background].map((color) => (
              <div key={color} className="overflow-hidden rounded-xl border" style={{ borderColor: theme.border }}>
                <div className="h-12" style={{ backgroundColor: color }} />
                <div className="px-1.5 py-1 text-[6px] font-medium" style={{ color: theme.muted }}>#{normalizeHex(color)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {[["Voice", "Clear, warm, confident."],["Shape", "Rounded geometry with sharp accents."],["Motion", "Quick, purposeful, never decorative."]].map(([title,text]) => (
          <div key={title} className="rounded-2xl border p-4" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
            <p className="text-[8px] font-bold uppercase tracking-[0.16em]" style={{ color: theme.primary }}>{title}</p>
            <p className="mt-2 text-[9px] leading-relaxed" style={{ color: theme.muted }}>{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function LogoPreview({ theme, paletteName }: { theme: PreviewTheme; paletteName: string }) {
  const mark = paletteName.slice(0, 1).toUpperCase();
  return (
    <div className="grid gap-3 p-4 sm:grid-cols-3 sm:p-6" style={{ backgroundColor: theme.background }}>
      {[
        { label: "Monogram", background: theme.primary, color: theme.primaryForeground },
        { label: "Wordmark", background: theme.surface, color: theme.text },
        { label: "Lockup", background: theme.inverse, color: theme.inverseText },
      ].map((tile) => (
        <div key={tile.label} className="flex min-h-[130px] flex-col justify-between rounded-xl border p-4" style={{ backgroundColor: tile.background, color: tile.color, borderColor: theme.border }}>
          <span className="text-[8px] font-semibold uppercase tracking-[0.2em] opacity-70">{tile.label}</span>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full text-base font-black" style={{ backgroundColor: theme.accent, color: theme.accentForeground }}>
              {mark}
            </span>
            <span className="text-sm font-extrabold tracking-tight">{tile.label === "Monogram" ? mark : paletteName}</span>
          </div>
          <span className="text-[8px] opacity-70">{tile.label === "Lockup" ? "Primary lockup" : "Core mark"}</span>
        </div>
      ))}
      <div className="sm:col-span-3 rounded-xl border p-4" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
        <p className="text-[8px] font-semibold uppercase tracking-[0.18em]" style={{ color: theme.muted }}>Clear space &amp; contrast</p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl text-lg font-black" style={{ backgroundColor: theme.primary, color: theme.primaryForeground }}>{mark}</span>
          <span className="flex h-12 w-12 items-center justify-center rounded-xl text-lg font-black" style={{ backgroundColor: theme.accent, color: theme.accentForeground }}>{mark}</span>
          <span className="flex h-12 w-12 items-center justify-center rounded-xl text-lg font-black" style={{ backgroundColor: theme.inverse, color: theme.inverseText }}>{mark}</span>
          <p className="max-w-sm text-[9px] leading-relaxed" style={{ color: theme.muted }}>
            The mark keeps a clear zone equal to its cap height on every side. Use the highest-contrast pairing for small sizes.
          </p>
        </div>
      </div>
    </div>
  );
}

function BusinessCardsPreview({ theme, paletteName }: { theme: PreviewTheme; paletteName: string }) {
  return (
    <div className="flex min-h-[330px] flex-wrap items-center justify-center gap-5 p-5 sm:p-8" style={{ backgroundColor: theme.background }}>
      <div className="w-[200px] rotate-[-4deg] rounded-lg p-4 shadow-xl" style={{ backgroundColor: theme.primary, color: theme.primaryForeground }}>
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-black" style={{ backgroundColor: theme.accent, color: theme.accentForeground }}>
            {paletteName.slice(0, 1).toUpperCase()}
          </span>
          <span className="text-[10px] font-extrabold">{paletteName}</span>
        </div>
        <p className="mt-12 text-[8px] uppercase tracking-[0.2em] opacity-70">Brand &amp; design</p>
        <p className="mt-1 text-[11px] font-bold">Avery Cole</p>
        <p className="text-[8px] opacity-80">hello@averycole.studio</p>
        <p className="text-[8px] opacity-80">+1 718 555 0142</p>
      </div>
      <div className="w-[200px] rotate-[3deg] rounded-lg border p-4 shadow-xl" style={{ backgroundColor: theme.surface, borderColor: theme.border, color: theme.text }}>
        <div className="flex items-center justify-between">
          <span className="flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-black" style={{ backgroundColor: theme.inverse, color: theme.inverseText }}>
            {paletteName.slice(0, 1).toUpperCase()}
          </span>
          <span className="text-[8px] uppercase tracking-[0.18em]" style={{ color: theme.muted }}>Studio</span>
        </div>
        <p className="mt-10 text-lg font-extrabold leading-none tracking-tight">{paletteName}</p>
        <p className="mt-2 text-[9px] leading-relaxed" style={{ color: theme.muted }}>
          Identity, editorial and digital design for ambitious teams.
        </p>
        <div className="mt-4 h-px w-full" style={{ backgroundColor: theme.border }} />
        <p className="mt-2 text-[8px]" style={{ color: theme.muted }}>averycole.studio</p>
      </div>
    </div>
  );
}

function PackagingPreview({ theme, paletteName }: { theme: PreviewTheme; paletteName: string }) {
  return (
    <div className="flex min-h-[350px] flex-wrap items-end justify-center gap-8 p-6 sm:p-10" style={{ backgroundColor: theme.background }}>
      <div className="relative">
        <div className="h-28 w-32 rounded-md border" style={{ backgroundColor: theme.primary, borderColor: theme.border }} />
        <div className="absolute -top-3 left-0 h-4 w-32 rounded-t-md" style={{ backgroundColor: theme.accent }} />
        <div className="absolute left-4 top-6 rounded bg-white/90 px-2 py-1 text-[7px] font-bold text-zinc-900">
          {paletteName}
        </div>
        <div className="absolute bottom-4 left-4 right-4 space-y-1">
          <MockLine width="70%" color={theme.primaryForeground} height={3} />
          <MockLine width="46%" color={theme.primaryForeground} height={3} />
        </div>
      </div>
      <div className="relative flex flex-col items-center">
        <div className="h-4 w-12 rounded-t-full" style={{ backgroundColor: theme.accent }} />
        <div className="h-32 w-16 rounded-t-xl rounded-b-lg border" style={{ backgroundColor: theme.surface, borderColor: theme.border }} />
        <div className="absolute bottom-3 left-1/2 w-14 -translate-x-1/2 rounded bg-white/90 px-1 py-1.5 text-center text-[7px] font-bold text-zinc-900">
          {paletteName}
          <span className="mt-1 block text-[5px] font-normal">Daily formula · 50ml</span>
        </div>
      </div>
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border" style={{ backgroundColor: theme.accent, borderColor: theme.border }}>
        <div className="flex h-16 w-16 items-center justify-center rounded-full text-center text-[8px] font-bold" style={{ backgroundColor: theme.surface, color: theme.text }}>
          {paletteName}
          <br />
          <span className="text-[5px] font-normal">No. 04</span>
        </div>
      </div>
    </div>
  );
}

function SocialPreview({ theme, paletteName }: { theme: PreviewTheme; paletteName: string }) {
  return (
    <div className="grid gap-3 p-4 sm:grid-cols-3 sm:p-6" style={{ backgroundColor: theme.background }}>
      <div className="relative flex aspect-square flex-col justify-between rounded-xl p-4" style={{ backgroundColor: theme.primary, color: theme.primaryForeground }}>
        <span className="text-[8px] font-semibold uppercase tracking-[0.2em] opacity-70">Launch week</span>
        <p className="text-2xl font-extrabold leading-none tracking-tight">Something new is coming.</p>
        <span className="text-[9px] font-semibold">01 · Save the date</span>
      </div>
      <div className="relative flex aspect-square flex-col justify-between rounded-xl p-4" style={{ backgroundColor: theme.accent, color: theme.accentForeground }}>
        <span className="text-[8px] font-semibold uppercase tracking-[0.2em] opacity-70">Studio note</span>
        <p className="text-lg font-extrabold leading-tight tracking-tight">Good design makes the next step feel obvious.</p>
        <span className="text-[9px] font-semibold">02 · Quote</span>
      </div>
      <div className="relative flex aspect-square flex-col justify-between rounded-xl border p-4" style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
        <span className="text-[8px] font-semibold uppercase tracking-[0.2em]" style={{ color: theme.muted }}>Product</span>
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full" style={{ backgroundColor: theme.soft, color: theme.deep }}>
          <span className="text-xl font-black">{paletteName.slice(0, 1).toUpperCase()}</span>
        </div>
        <div>
          <p className="text-[11px] font-bold">{paletteName} essentials</p>
          <p className="mt-1 text-[8px]" style={{ color: theme.muted }}>Now available · Shop the edit</p>
        </div>
      </div>
    </div>
  );
}

function ProductLabelPreview({ theme, paletteName }: { theme: PreviewTheme; paletteName: string }) {
  return (
    <div className="flex min-h-[350px] items-center justify-center gap-8 p-6" style={{ backgroundColor: theme.background }}>
      <div className="relative flex flex-col items-center">
        <div className="h-5 w-12 rounded-t-full" style={{ backgroundColor: theme.accent }} />
        <div className="h-10 w-16" style={{ backgroundColor: theme.primary }} />
        <div className="h-32 w-28 rounded-b-2xl" style={{ backgroundColor: theme.primary }} />
        <div className="absolute bottom-6 left-1/2 w-24 -translate-x-1/2 rounded-md bg-white/95 p-2 text-center text-zinc-900">
          <p className="text-[8px] font-black uppercase tracking-[0.12em]">{paletteName}</p>
          <p className="mt-0.5 text-[6px]">Botanical oil · 30 ml</p>
          <div className="mx-auto mt-1.5 flex h-4 w-full items-end justify-center gap-px" aria-hidden>
            {[0.4, 0.7, 0.3, 1, 0.55, 0.8, 0.35, 0.65, 0.45, 0.9].map((height, i) => (
              <span key={i} className="w-px bg-zinc-900" style={{ height: `${height * 100}%` }} />
            ))}
          </div>
          <p className="mt-1 text-[4px] tracking-[0.18em]">BATCH 042 · MADE IN SMALL BATCHES</p>
        </div>
      </div>
      <div className="max-w-[150px]">
        <p className="text-[8px] font-semibold uppercase tracking-[0.2em]" style={{ color: theme.primary }}>Ingredient story</p>
        <p className="mt-2 text-lg font-extrabold leading-tight tracking-tight">Less, but better.</p>
        <p className="mt-2 text-[9px] leading-relaxed" style={{ color: theme.muted }}>
          Cold-pressed botanicals, mineral pigments and nothing synthetic. The label stays quiet so the formula can speak.
        </p>
        <div className="mt-3 flex flex-wrap gap-1">
          {["Vegan", "Refillable", "Clinically tested"].map((tag) => (
            <span key={tag} className="rounded-full border px-1.5 py-0.5 text-[7px]" style={{ borderColor: theme.border, color: theme.muted }}>{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function BrandingBoard({
  template,
  theme,
  paletteName,
}: {
  template: BrandingPreviewKey;
  theme: PreviewTheme;
  paletteName: string;
}) {
  switch (template) {
    case "logo":
      return <LogoPreview theme={theme} paletteName={paletteName} />;
    case "business-cards":
      return <BusinessCardsPreview theme={theme} paletteName={paletteName} />;
    case "packaging":
      return <PackagingPreview theme={theme} paletteName={paletteName} />;
    case "social":
      return <SocialPreview theme={theme} paletteName={paletteName} />;
    case "product-label":
      return <ProductLabelPreview theme={theme} paletteName={paletteName} />;
    case "brand-kit":
    default:
      return <BrandKitPreview theme={theme} paletteName={paletteName} />;
  }
}

export function DesignPreview({
  name,
  colors,
  href,
  palettes,
  defaultTemplate,
  heading = "See It in Real Design",
  description = "Preview this palette in realistic website and branding contexts. Switch templates, change the design context, then copy the exact hex codes.",
}: DesignPreviewProps) {
  const headingId = useId();
  const paletteSelectId = useId();
  const [paletteIndex, setPaletteIndex] = useState(0);
  const [mode, setMode] = useState<PreviewMode>("light");
  const [surface, setSurface] = useState<"website" | "branding">("website");
  const [website, setWebsite] = useState<WebsitePreviewKey>(defaultTemplate ?? defaultWebsitePreview());
  const [branding, setBranding] = useState<BrandingPreviewKey>("brand-kit");
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const options = useMemo<DesignPreviewPalette[]>(() => {
    if (palettes && palettes.length > 0) return palettes;
    return [{ name, colors, href }];
  }, [palettes, name, colors, href]);

  const active = options[Math.min(paletteIndex, options.length - 1)] ?? options[0];
  const theme = useMemo(() => buildPreviewTheme(active.colors, mode), [active.colors, mode]);
  const copyAllText = active.colors.map((hex) => `#${normalizeHex(hex) ?? hex}`).join(", ");
  const activeHref = active.href ?? href;

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function copyText(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(null), 1700);
    } catch {
      // Clipboard access can be blocked; the swatch remains selectable.
    }
  }

  function downloadPaletteInfo() {
    const payload = {
      name: active.name,
      colors: active.colors.map((hex) => `#${normalizeHex(hex) ?? hex}`),
      hex: active.colors.map((hex) => normalizeHex(hex) ?? hex),
      context: `${surface} · ${surface === "website" ? website : branding} · ${mode}`,
      exportedFrom: "Color Palettes",
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${slugify(active.name)}-palette.json`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  }

  return (
    <section aria-labelledby={headingId} className="mt-12">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="section-label mb-2">Real-world preview</p>
          <h2 id={headingId} className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
            {heading}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">{description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {activeHref && (
            <Link href={activeHref} className="btn btn-secondary btn-sm">
              Open palette page
            </Link>
          )}
          <button type="button" onClick={downloadPaletteInfo} className="btn btn-secondary btn-sm">
            Download palette info
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 sm:p-4">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <div role="group" aria-label="Preview type" className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface-soft)] p-0.5">
              {(["website", "branding"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSurface(item)}
                  aria-pressed={surface === item}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                    surface === item
                      ? "bg-[var(--surface)] text-[var(--foreground)] shadow-sm"
                      : "text-[var(--muted)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <div role="group" aria-label="Design context" className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface-soft)] p-0.5">
              {(["light", "dark"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setMode(item)}
                  aria-pressed={mode === item}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                    mode === item
                      ? "bg-[var(--surface)] text-[var(--foreground)] shadow-sm"
                      : "text-[var(--muted)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {options.length > 1 && (
              <div className="flex items-center gap-2">
                <label htmlFor={paletteSelectId} className="text-xs font-medium text-[var(--faint)]">
                  Palette
                </label>
                <select
                  id={paletteSelectId}
                  value={paletteIndex}
                  onChange={(event) => setPaletteIndex(Number(event.target.value))}
                  className="field h-9 w-auto max-w-[15rem] px-2.5 text-xs"
                >
                  {options.map((option, index) => (
                    <option key={`${option.name}-${index}`} value={index}>
                      {option.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <button
              type="button"
              onClick={() => copyText(copyAllText, "all")}
              className="btn btn-secondary btn-sm"
            >
              {copied === "all" ? "Copied!" : "Copy palette"}
            </button>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Preview template">
          {(surface === "website" ? WEBSITE_PREVIEWS : BRANDING_PREVIEWS).map((template) => {
            const activeKey = surface === "website" ? website : branding;
            const isActive = activeKey === template.key;
            return (
              <button
                key={template.key}
                type="button"
                title={template.description}
                aria-pressed={isActive}
                onClick={() => {
                  if (surface === "website") setWebsite(template.key as WebsitePreviewKey);
                  else setBranding(template.key as BrandingPreviewKey);
                }}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
                }`}
              >
                {template.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {active.colors.map((hex) => {
            const norm = normalizeHex(hex) ?? hex;
            const isCopied = copied === norm;
            return (
              <button
                key={norm}
                type="button"
                onClick={() => copyText(`#${norm}`, norm)}
                aria-label={`Copy #${norm}`}
                title={`Copy #${norm}`}
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] py-1 pl-1 pr-2.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--border-strong)]"
              >
                <span className="h-6 w-6 rounded-full border border-black/10" style={{ backgroundColor: `#${norm}` }} />
                <span className="font-mono-codes">#{norm}</span>
                <span className="text-[10px] text-[var(--faint)] group-hover:text-[var(--foreground)]">
                  {isCopied ? "Copied" : "Copy"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-[var(--border)] bg-[linear-gradient(180deg,var(--surface-soft),var(--surface))] p-3 sm:p-5">
        <div
          className="mx-auto overflow-hidden rounded-2xl border"
          style={{ borderColor: theme.border, backgroundColor: theme.background, color: theme.text, boxShadow: theme.shadow }}
        >
          {surface === "website" ? (
            <>
              <div
                className="flex items-center gap-2 border-b px-4 py-2.5 text-[10px]"
                style={{ backgroundColor: theme.surface, borderColor: theme.border, color: theme.muted }}
              >
                <span className="flex gap-1.5" aria-hidden>
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "#ff5f57" }} />
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "#febc2e" }} />
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "#28c840" }} />
                </span>
                <span className="mx-auto hidden max-w-sm flex-1 truncate rounded-md border px-3 py-1 text-center sm:block" style={{ backgroundColor: theme.background, borderColor: theme.border }}>
                  colorpalettes.site/preview/{website}
                </span>
                <span className="hidden text-[9px] font-medium uppercase tracking-[0.14em] md:inline">Live preview</span>
              </div>
              <div className="min-h-[520px]">
                <WebsiteTemplate template={website} theme={theme} />
              </div>
            </>
          ) : (
            <div className="min-h-[520px]">
              <BrandingBoard template={branding} theme={theme} paletteName={active.name} />
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 grid gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:grid-cols-3">
        {[{label:'Text on background', fg: theme.text, bg: theme.background},{label:'Button label', fg: theme.primaryForeground, bg: theme.primary},{label:'Accent label', fg: theme.accentForeground, bg: theme.accent}].map((item) => {
          const ratio = contrastRatio(item.fg, item.bg);
          const pass = ratio >= 4.5;
          return (
            <div key={item.label} className="rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] p-3">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-[var(--foreground)]">{item.label}</p>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${pass ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                  {pass ? 'AA pass' : 'Check'}
                </span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <span className="inline-flex h-8 items-center rounded-md px-2 text-[10px] font-semibold" style={{ backgroundColor: '#' + item.bg, color: '#' + item.fg }}>Aa</span>
                <p className="text-[11px] text-[var(--muted)]">{ratio.toFixed(2)}:1 contrast</p>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-[var(--faint)]">
        Previewing <span className="font-semibold text-[var(--muted)]">{active.name}</span> with the palette&apos;s actual hex values. Tints and shades are only introduced when a palette needs a usable light or dark surface.
      </p>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `Copied ${copied === "all" ? "palette" : `#${copied}`}` : ""}
      </span>
    </section>
  );
}
