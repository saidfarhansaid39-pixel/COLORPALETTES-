"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { normalizeHex } from "@/lib/color";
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

function isLight(hex: string): boolean {
  const norm = normalizeHex(hex);
  if (!norm) return true;
  const value = parseInt(norm.slice(0, 2), 16) * 0.299 +
    parseInt(norm.slice(2, 4), 16) * 0.587 +
    parseInt(norm.slice(4, 6), 16) * 0.114;
  return value > 150;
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
      <div className="grid gap-6 px-4 py-7 sm:px-6 md:grid-cols-[1.05fr_0.95fr] md:items-center">
        <div>
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[9px] font-semibold"
            style={{ backgroundColor: theme.soft, color: theme.deep }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: theme.accent }} />
            New · AI workflows
          </span>
          <h3 className="mt-3 text-2xl font-extrabold leading-[1.08] tracking-tight sm:text-3xl">
            Ship better products,
            <br />
            <span style={{ color: theme.primary }}>without the busywork.</span>
          </h3>
          <p className="mt-3 max-w-sm text-[11px] leading-relaxed" style={{ color: theme.muted }}>
            One workspace for planning, building and launching. Give every team a clear view of what matters next.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <MiniButton theme={theme}>Start free trial</MiniButton>
            <MiniButton theme={theme} variant="outline">Book a demo</MiniButton>
          </div>
          <p className="mt-3 text-[9px] font-medium" style={{ color: theme.muted }}>
            Trusted by 4,000+ product teams · No credit card required
          </p>
        </div>
        <div className="rounded-xl border p-3" style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-5 w-5 rounded-md" style={{ backgroundColor: theme.primary }} />
              <MockLine width="54px" color={theme.border} height={4} />
            </div>
            <span className="rounded-full px-2 py-0.5 text-[8px] font-semibold" style={{ backgroundColor: theme.soft, color: theme.deep }}>
              Live
            </span>
          </div>
          <div className="mt-3 grid grid-cols-[1.35fr_0.65fr] gap-2">
            <div className="rounded-lg p-2.5" style={{ backgroundColor: theme.background }}>
              <div className="flex items-center justify-between">
                <MockLine width="42px" color={theme.muted} height={3} />
                <MockLine width="20px" color={theme.border} height={3} />
              </div>
              <div className="mt-3 flex h-20 items-end gap-1.5">
                {[44, 60, 46, 76, 58, 88, 70, 96, 82].map((height, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-t"
                    style={{
                      height: `${height}%`,
                      backgroundColor: i === 7 ? theme.accent : i % 2 === 0 ? theme.primary : theme.soft,
                      opacity: i === 7 ? 1 : 0.82,
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="space-y-2">
              {[theme.primary, theme.accent, theme.soft].map((color, i) => (
                <div key={i} className="rounded-lg p-2" style={{ backgroundColor: theme.surfaceStrong }}>
                  <span className="block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
                  <div className="mt-2 space-y-1">
                    <MockLine width="100%" color={theme.border} height={3} />
                    <MockLine width="70%" color={theme.border} height={3} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between rounded-lg px-2.5 py-2" style={{ backgroundColor: theme.soft }}>
            <MockLine width="58px" color={theme.deep} height={3} />
            <span className="text-[8px] font-bold" style={{ color: theme.deep }}>+24%</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 border-t px-4 py-4 sm:px-6" style={{ borderColor: theme.border }}>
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
      <div className="grid gap-5 px-4 py-7 sm:px-6 md:grid-cols-[1fr_0.9fr] md:items-center">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.22em]" style={{ color: theme.primary }}>
            Coastal kitchen · Est. 2018
          </p>
          <h3
            className="mt-3 text-3xl font-normal leading-[1.04] tracking-tight sm:text-4xl"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Seasonal plates,
            <br />
            slow evenings.
          </h3>
          <p className="mt-3 max-w-sm text-[11px] leading-relaxed" style={{ color: theme.muted }}>
            A neighbourhood table serving bright, produce-led food and wine poured with generosity.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <MiniButton theme={theme}>Book a table</MiniButton>
            <span className="text-[10px] font-semibold" style={{ color: theme.muted }}>View menu →</span>
          </div>
          <div className="mt-5 flex items-center gap-3 text-[9px]" style={{ color: theme.muted }}>
            <span className="h-px w-8" style={{ backgroundColor: theme.primary }} />
            Tuesday – Sunday · 5pm til late
          </div>
        </div>
        <div className="relative min-h-[190px] overflow-hidden rounded-xl" style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})` }}>
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full" style={{ backgroundColor: theme.surface, opacity: 0.16 }} />
          <div className="absolute bottom-5 left-5 right-5 rounded-xl p-4" style={{ backgroundColor: theme.surface, color: theme.text }}>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg" style={{ backgroundColor: theme.accent, color: theme.accentForeground }} aria-hidden>
                ◌
              </span>
              <div>
                <p className="text-[11px] font-bold">Charred leek & hazelnut</p>
                <p className="mt-0.5 text-[9px]" style={{ color: theme.muted }}>Brown butter, lemon, aged pecorino</p>
              </div>
            </div>
          </div>
          <div className="absolute right-6 top-6 h-16 w-16 rotate-12 rounded-2xl border" style={{ borderColor: theme.accentForeground, opacity: 0.5 }} />
        </div>
      </div>
      <div className="mx-4 mb-5 grid gap-2 rounded-xl border p-4 sm:mx-6 sm:grid-cols-3" style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
        {[
          ["Burrata", "heirloom tomato, basil oil", "14"],
          ["Hand-cut pasta", "brown shrimp, chilli, lemon", "24"],
          ["Olive oil cake", "crème fraîche, honey", "11"],
        ].map(([name, description, price]) => (
          <div key={name} className="flex items-start justify-between gap-3 border-b pb-2 last:border-0 sm:block sm:border-0 sm:pb-0">
            <div>
              <p className="text-[10px] font-bold">{name}</p>
              <p className="mt-0.5 text-[8px]" style={{ color: theme.muted }}>{description}</p>
            </div>
            <p className="text-[10px] font-semibold" style={{ color: theme.primary }}>${price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function LuxuryPreview({ theme }: { theme: PreviewTheme }) {
  return (
    <div style={{ backgroundColor: theme.background, fontFamily: "Georgia, 'Times New Roman', serif" }}>
      <div className="flex items-center justify-between border-b px-4 py-2 text-[8px] uppercase tracking-[0.24em] sm:px-6" style={{ borderColor: theme.border, color: theme.muted }}>
        <span>Complimentary shipping</span>
        <span className="hidden sm:inline">Client services</span>
      </div>
      <div className="flex items-center justify-between border-b px-4 py-4 sm:px-6" style={{ borderColor: theme.border }}>
        <span className="text-lg tracking-[0.18em]">MAISON</span>
        <div className="hidden items-center gap-5 text-[9px] uppercase tracking-[0.2em] sm:flex" style={{ color: theme.muted }}>
          <span>Collections</span>
          <span>Atelier</span>
          <span>Journal</span>
        </div>
        <span className="text-[9px] uppercase tracking-[0.2em]" style={{ color: theme.muted }}>Search · Bag (0)</span>
      </div>
      <div className="grid gap-5 px-4 py-8 sm:px-6 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <div>
          <p className="text-[9px] uppercase tracking-[0.26em]" style={{ color: theme.primary }}>The winter edit</p>
          <h3 className="mt-4 text-3xl font-normal leading-[1.02] tracking-tight sm:text-4xl">
            Quietly
            <br />
            exceptional.
          </h3>
          <p className="mt-4 max-w-xs text-[11px] leading-relaxed" style={{ color: theme.muted, fontFamily: "Inter, system-ui, sans-serif" }}>
            Considered objects for the modern interior. Made in small batches, designed to be kept.
          </p>
          <div className="mt-5 inline-flex border-b pb-1 text-[10px] uppercase tracking-[0.18em]" style={{ borderColor: theme.primary, color: theme.text }}>
            Discover the collection
          </div>
        </div>
        <div className="relative min-h-[220px] overflow-hidden rounded-sm" style={{ backgroundColor: theme.primary }}>
          <div className="absolute inset-5 border" style={{ borderColor: theme.accentForeground, opacity: 0.45 }} />
          <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border" style={{ borderColor: theme.accentForeground, opacity: 0.7 }} />
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-[8px] uppercase tracking-[0.2em]" style={{ color: theme.accentForeground }}>
            <span>Object no. 04</span>
            <span>Edition of 50</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 px-4 pb-6 sm:px-6">
        {[
          ["The vase", "Hand-thrown stoneware", "240"],
          ["The throw", "Undyed alpaca wool", "180"],
          ["The tray", "Solid oak, oiled", "120"],
        ].map(([name, description, price]) => (
          <div key={name}>
            <div className="h-16 rounded-sm" style={{ backgroundColor: theme.surfaceStrong }} />
            <p className="mt-2 text-[10px]">{name}</p>
            <p className="mt-0.5 text-[8px]" style={{ color: theme.muted, fontFamily: "Inter, system-ui, sans-serif" }}>{description}</p>
            <p className="mt-1 text-[9px]" style={{ color: theme.primary }}>${price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function EcommercePreview({ theme }: { theme: PreviewTheme }) {
  return (
    <div style={{ backgroundColor: theme.background }}>
      <div className="px-4 py-1.5 text-center text-[8px] font-semibold uppercase tracking-[0.18em] sm:px-6" style={{ backgroundColor: theme.accent, color: theme.accentForeground }}>
        Free delivery on orders over $75 · Returns extended to 60 days
      </div>
      <MiniNav theme={theme} brand="Lumen" links={["New in", "Women", "Men", "Objects"]} cta="Bag (2)" />
      <div className="grid gap-5 px-4 py-6 sm:px-6 md:grid-cols-[0.85fr_1.15fr] md:items-center">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em]" style={{ color: theme.primary }}>New season</p>
          <h3 className="mt-2 text-2xl font-extrabold leading-[1.06] tracking-tight sm:text-3xl">
            Everyday
            <br />
            essentials.
          </h3>
          <p className="mt-2 max-w-xs text-[10px] leading-relaxed" style={{ color: theme.muted }}>
            Considered pieces in a palette made for layering. Designed to wear together, season after season.
          </p>
          <div className="mt-4 flex gap-2">
            <MiniButton theme={theme}>Shop new in</MiniButton>
            <MiniButton theme={theme} variant="outline">View lookbook</MiniButton>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            ["Ribbed knit", "88", theme.primary],
            ["Relaxed pant", "72", theme.accent],
            ["Canvas tote", "48", theme.soft],
          ].map(([name, price, color], i) => (
            <div key={name} className="overflow-hidden rounded-lg border" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
              <div className="relative h-20" style={{ backgroundColor: color as string }}>
                <span className="absolute bottom-2 left-2 rounded bg-white/80 px-1.5 py-0.5 text-[7px] font-semibold text-zinc-900">
                  {i === 0 ? "Bestseller" : i === 1 ? "New" : "Low stock"}
                </span>
              </div>
              <div className="p-2">
                <p className="text-[9px] font-semibold">{name}</p>
                <div className="mt-1 flex items-center justify-between">
                  <p className="text-[9px]" style={{ color: theme.muted }}>${price}</p>
                  <span className="text-[8px]" style={{ color: theme.accent }} aria-hidden>★★★★★</span>
                </div>
                <span className="mt-2 block rounded px-2 py-1 text-center text-[8px] font-semibold" style={{ backgroundColor: theme.primary, color: theme.primaryForeground }}>
                  Add to bag
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-4 mb-5 flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2.5 sm:mx-6" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
        <div className="flex items-center gap-2">
          <span className="h-6 w-6 rounded-full" style={{ backgroundColor: theme.soft }} />
          <div>
            <p className="text-[9px] font-semibold">Members get more</p>
            <p className="text-[8px]" style={{ color: theme.muted }}>Early access, free alterations and 5% back.</p>
          </div>
        </div>
        <span className="text-[8px] font-semibold" style={{ color: theme.primary }}>Join free →</span>
      </div>
    </div>
  );
}

function BeautyPreview({ theme }: { theme: PreviewTheme }) {
  return (
    <div style={{ backgroundColor: theme.background }}>
      <MiniNav theme={theme} brand="Serein" links={["Shop", "Rituals", "Ingredients", "Journal"]} cta="Shop now" />
      <div className="grid gap-5 px-4 py-7 sm:px-6 md:grid-cols-[1fr_0.8fr] md:items-center">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.24em]" style={{ color: theme.primary }}>Skin, simplified</p>
          <h3 className="mt-3 text-3xl font-extrabold leading-[1.02] tracking-tight sm:text-4xl">
            A calmer
            <br />
            <span style={{ color: theme.accent }}>daily ritual.</span>
          </h3>
          <p className="mt-3 max-w-sm text-[11px] leading-relaxed" style={{ color: theme.muted }}>
            Barrier-first formulas with clinically studied ingredients. Nothing extra, nothing missing.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <MiniButton theme={theme}>Build your routine</MiniButton>
            <MiniButton theme={theme} variant="soft">Take the quiz</MiniButton>
          </div>
          <div className="mt-4 flex flex-wrap gap-3 text-[8px] font-medium" style={{ color: theme.muted }}>
            <span>Dermatologist tested</span>
            <span>·</span>
            <span>Fragrance free</span>
            <span>·</span>
            <span>Recyclable packaging</span>
          </div>
        </div>
        <div className="relative flex min-h-[210px] items-center justify-center rounded-2xl" style={{ background: `linear-gradient(145deg, ${theme.soft}, ${theme.surfaceStrong})` }}>
          <div className="absolute left-5 top-5 rounded-full px-2 py-1 text-[8px] font-semibold" style={{ backgroundColor: theme.surface, color: theme.deep }}>
            Bestseller
          </div>
          <div className="flex flex-col items-center">
            <div className="h-28 w-16 rounded-t-2xl rounded-b-lg border" style={{ backgroundColor: theme.primary, borderColor: theme.border }} />
            <div className="h-4 w-10 rounded-t" style={{ backgroundColor: theme.accent }} />
            <div className="mt-2 rounded bg-white/90 px-3 py-1 text-[8px] font-bold text-zinc-900">SEREIN · 30ml</div>
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[8px]" style={{ color: theme.deep }}>
            <span>Barrier repair serum</span>
            <span className="font-bold">$42</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 px-4 pb-6 sm:px-6">
        {[
          ["Cleanse", "Gentle gel wash", "24"],
          ["Hydrate", "Barrier serum", "42"],
          ["Protect", "Daily fluid SPF 50", "32"],
        ].map(([step, name, price], i) => (
          <div key={step} className="rounded-xl border p-3" style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
            <span className="flex h-6 w-6 items-center justify-center rounded-full text-[8px] font-bold" style={{ backgroundColor: i === 1 ? theme.accent : theme.soft, color: i === 1 ? theme.accentForeground : theme.deep }}>
              {i + 1}
            </span>
            <p className="mt-2 text-[9px] font-bold">{step}</p>
            <p className="mt-0.5 text-[8px]" style={{ color: theme.muted }}>{name}</p>
            <p className="mt-2 text-[9px] font-semibold" style={{ color: theme.primary }}>${price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PortfolioPreview({ theme }: { theme: PreviewTheme }) {
  return (
    <div style={{ backgroundColor: theme.background }}>
      <div className="flex items-center justify-between border-b px-4 py-4 sm:px-6" style={{ borderColor: theme.border }}>
        <span className="text-[10px] font-bold uppercase tracking-[0.18em]">Avery Cole</span>
        <div className="flex items-center gap-4 text-[9px] font-medium" style={{ color: theme.muted }}>
          <span>Work</span>
          <span>About</span>
          <span className="rounded-full px-2 py-1" style={{ backgroundColor: theme.primary, color: theme.primaryForeground }}>Contact</span>
        </div>
      </div>
      <div className="px-4 py-8 sm:px-6">
        <p className="text-[9px] font-semibold uppercase tracking-[0.22em]" style={{ color: theme.primary }}>Independent designer · Brooklyn</p>
        <h3 className="mt-3 max-w-2xl text-3xl font-extrabold leading-[0.98] tracking-tight sm:text-5xl">
          I design identities
          <br />
          that feel <span style={{ color: theme.accent }}>inevitable.</span>
        </h3>
        <p className="mt-4 max-w-md text-[11px] leading-relaxed" style={{ color: theme.muted }}>
          Brand systems, editorial direction and digital experiences for culture-led businesses.
        </p>
      </div>
      <div className="grid gap-3 px-4 pb-6 sm:grid-cols-[1.25fr_0.75fr] sm:px-6">
        <div className="relative min-h-[160px] overflow-hidden rounded-xl p-4" style={{ backgroundColor: theme.primary, color: theme.primaryForeground }}>
          <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full" style={{ backgroundColor: theme.accent, opacity: 0.7 }} />
          <p className="text-[8px] font-semibold uppercase tracking-[0.2em]">Selected work · 2026</p>
          <p className="mt-8 max-w-[14rem] text-2xl font-extrabold leading-none tracking-tight">Field Notes</p>
          <p className="mt-2 text-[9px] opacity-80">Editorial identity for a slow travel journal.</p>
          <span className="absolute bottom-4 right-4 text-[9px] font-semibold">View case study →</span>
        </div>
        <div className="grid gap-3">
          {[
            ["Morrow", "Hospitality brand", theme.accent],
            ["Common Ground", "Retail packaging", theme.surfaceStrong],
          ].map(([title, subtitle, color]) => (
            <div key={title} className="relative overflow-hidden rounded-xl p-4" style={{ backgroundColor: color as string, color: isLight(color as string) ? "#171717" : "#F8FAFC" }}>
              <p className="text-[8px] font-semibold uppercase tracking-[0.18em] opacity-75">{subtitle}</p>
              <p className="mt-5 text-lg font-extrabold tracking-tight">{title}</p>
              <span className="absolute bottom-3 right-4 text-[9px]">↗</span>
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
      <MiniNav theme={theme} brand="FRAME®" links={["Work", "Services", "Studio", "Journal"]} cta="Start a project" />
      <div className="px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.22em]" style={{ color: theme.primary }}>Independent creative studio</p>
            <h3 className="mt-3 max-w-2xl text-3xl font-extrabold leading-[0.92] tracking-tight sm:text-5xl">
              We build brands
              <br />
              that <span style={{ color: theme.accent }}>move.</span>
            </h3>
          </div>
          <p className="max-w-[12rem] text-[10px] leading-relaxed" style={{ color: theme.muted }}>
            Strategy, identity and digital for ambitious teams. From first sketch to launch day.
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <MiniButton theme={theme}>View our work</MiniButton>
          <MiniButton theme={theme} variant="outline">Book an intro call</MiniButton>
        </div>
      </div>
      <div className="mx-4 grid gap-2 rounded-xl border p-3 sm:mx-6 sm:grid-cols-3" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
        {[
          ["01", "Brand strategy", "Positioning, naming, messaging"],
          ["02", "Visual identity", "Logo systems, type, art direction"],
          ["03", "Digital product", "Websites, campaigns, experiences"],
        ].map(([number, title, text]) => (
          <div key={title} className="rounded-lg p-3" style={{ backgroundColor: theme.background }}>
            <span className="text-[8px] font-bold" style={{ color: theme.primary }}>{number}</span>
            <p className="mt-2 text-[10px] font-bold">{title}</p>
            <p className="mt-1 text-[8px] leading-relaxed" style={{ color: theme.muted }}>{text}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 grid gap-2 px-4 pb-6 sm:grid-cols-3 sm:px-6">
        {[
          ["Aster", "Brand identity", theme.primary],
          ["Northline", "Digital platform", theme.accent],
          ["Common", "Campaign system", theme.soft],
        ].map(([name, type, color]) => (
          <div key={name} className="relative overflow-hidden rounded-lg p-3" style={{ backgroundColor: color as string, color: isLight(color as string) ? "#171717" : "#F8FAFC" }}>
            <p className="text-[8px] uppercase tracking-[0.18em] opacity-75">{type}</p>
            <p className="mt-8 text-sm font-extrabold tracking-tight">{name}</p>
            <span className="absolute bottom-3 right-3 text-[9px]">↗</span>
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
      <div className="grid gap-6 px-4 py-7 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em]" style={{ color: theme.primary }}>Business, built forward</p>
          <h3 className="mt-3 text-2xl font-extrabold leading-[1.06] tracking-tight sm:text-4xl">
            Clear thinking.
            <br />
            Better outcomes.
          </h3>
          <p className="mt-3 max-w-sm text-[11px] leading-relaxed" style={{ color: theme.muted }}>
            Advisory and operations for teams navigating change. Practical strategy, measurable progress.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <MiniButton theme={theme}>Explore solutions</MiniButton>
            <MiniButton theme={theme} variant="outline">Our approach</MiniButton>
          </div>
        </div>
        <div className="rounded-xl border p-3" style={{ backgroundColor: theme.surface, borderColor: theme.border }}>
          <div className="flex items-center justify-between">
            <p className="text-[9px] font-bold">Quarterly outlook</p>
            <span className="rounded-full px-2 py-0.5 text-[8px] font-semibold" style={{ backgroundColor: theme.soft, color: theme.deep }}>Q4</span>
          </div>
          <div className="mt-3 space-y-2.5">
            {[
              ["Revenue growth", "84%", theme.primary],
              ["Operating margin", "62%", theme.accent],
              ["Retention", "91%", theme.deep],
            ].map(([label, value, color]) => (
              <div key={label}>
                <div className="flex items-center justify-between text-[8px]">
                  <span style={{ color: theme.muted }}>{label}</span>
                  <span className="font-bold">{value}</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full" style={{ backgroundColor: theme.surfaceStrong }}>
                  <div className="h-full rounded-full" style={{ width: value, backgroundColor: color as string }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between rounded-lg px-2.5 py-2" style={{ backgroundColor: theme.background }}>
            <span className="text-[8px]" style={{ color: theme.muted }}>Client satisfaction</span>
            <span className="text-[10px] font-extrabold" style={{ color: theme.primary }}>4.9 / 5</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 px-4 pb-6 sm:px-6">
        {[
          ["Strategy", "A clear path from ambition to action."],
          ["Operations", "Systems that keep momentum visible."],
          ["Advisory", "Senior support when it matters most."],
        ].map(([title, text]) => (
          <div key={title} className="rounded-lg border p-3" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
            <span className="block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: theme.primary }} />
            <p className="mt-2 text-[9px] font-bold">{title}</p>
            <p className="mt-1 text-[8px] leading-relaxed" style={{ color: theme.muted }}>{text}</p>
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
    <div className="p-4 sm:p-6" style={{ backgroundColor: theme.background }}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[8px] font-semibold uppercase tracking-[0.22em]" style={{ color: theme.primary }}>Brand identity</p>
          <p className="mt-1 text-lg font-extrabold tracking-tight">{paletteName}</p>
        </div>
        <span className="rounded-full border px-2.5 py-1 text-[8px] font-medium" style={{ borderColor: theme.border, color: theme.muted }}>
          Visual system · v1.0
        </span>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-[1.25fr_0.75fr]">
        <div className="rounded-xl p-5" style={{ backgroundColor: theme.inverse, color: theme.inverseText }}>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full text-xl font-black" style={{ backgroundColor: theme.primary, color: theme.primaryForeground }}>
              {paletteName.slice(0, 1).toUpperCase()}
            </span>
            <div>
              <p className="text-lg font-extrabold tracking-tight">{paletteName}</p>
              <p className="text-[8px] uppercase tracking-[0.2em] opacity-70">Studio mark</p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-2xl font-extrabold leading-tight tracking-tight">
            Designed to be remembered.
          </p>
          <div className="mt-6 flex flex-wrap gap-1.5">
            <span className="rounded-full px-2 py-1 text-[8px] font-semibold" style={{ backgroundColor: theme.primary, color: theme.primaryForeground }}>Primary</span>
            <span className="rounded-full px-2 py-1 text-[8px] font-semibold" style={{ backgroundColor: theme.accent, color: theme.accentForeground }}>Accent</span>
            <span className="rounded-full border px-2 py-1 text-[8px] font-semibold" style={{ borderColor: theme.border }}>Neutral</span>
          </div>
        </div>
        <div className="grid gap-2">
          <div className="rounded-lg p-3" style={{ backgroundColor: theme.surface, border: `1px solid ${theme.border}` }}>
            <p className="text-[8px] font-semibold uppercase tracking-[0.18em]" style={{ color: theme.muted }}>Typography</p>
            <p className="mt-2 text-xl font-extrabold tracking-tight">Aa</p>
            <p className="mt-1 text-[8px]" style={{ color: theme.muted }}>Display / Inter Bold</p>
            <p className="mt-2 text-[10px]">The quick brown fox jumps over the lazy dog.</p>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {[theme.primary, theme.accent, theme.deep, theme.background].map((color) => (
              <span key={color} className="h-10 rounded-md border" style={{ backgroundColor: color, borderColor: theme.border }} />
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {[
          ["Voice", "Clear, warm, confident."],
          ["Shape", "Rounded geometry with sharp accents."],
          ["Motion", "Quick, purposeful, never decorative."],
        ].map(([title, text]) => (
          <div key={title} className="rounded-lg border p-3" style={{ borderColor: theme.border, backgroundColor: theme.surface }}>
            <p className="text-[8px] font-bold uppercase tracking-[0.16em]">{title}</p>
            <p className="mt-1.5 text-[9px] leading-relaxed" style={{ color: theme.muted }}>{text}</p>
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

      <div className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-2.5 sm:p-4">
        <div
          className="mx-auto overflow-hidden rounded-xl border"
          style={{ borderColor: theme.border, backgroundColor: theme.background, color: theme.text, boxShadow: theme.shadow }}
        >
          {surface === "website" ? (
            <>
              <div
                className="flex items-center gap-2 border-b px-3 py-2 text-[9px]"
                style={{ backgroundColor: theme.surface, borderColor: theme.border, color: theme.muted }}
              >
                <span className="flex gap-1" aria-hidden>
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: theme.accent }} />
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: theme.primary }} />
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: theme.muted, opacity: 0.5 }} />
                </span>
                <span className="ml-2 flex-1 truncate rounded-md px-2.5 py-1" style={{ backgroundColor: theme.background }}>
                  colorpalettes.site/preview/{website}
                </span>
                <span className="hidden sm:inline">Live preview</span>
              </div>
              <div className="min-h-[480px]">
                <WebsiteTemplate template={website} theme={theme} />
              </div>
            </>
          ) : (
            <div className="min-h-[480px]">
              <BrandingBoard template={branding} theme={theme} paletteName={active.name} />
            </div>
          )}
        </div>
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
