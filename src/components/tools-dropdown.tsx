"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { TOOLS } from "@/lib/tools";
import { openProModal } from "@/components/pro-modal";

type MenuItem = {
  href: string;
  title: string;
  desc: string;
  dot: string;
};

const FEATURED: MenuItem[] = [
  {
    href: "/color-palette-generator",
    title: "Palette Generator",
    desc: "Create beautiful color schemes in seconds. Just hit the spacebar.",
    dot: "#06b6d4",
  },
  {
    href: "/palettes",
    title: "Explore Palettes",
    desc: "Get inspired by 530,000+ palettes by color, style and topic.",
    dot: "#3b82f6",
  },
  {
    href: "/image-picker",
    title: "Image Picker",
    desc: "Extract beautiful colors from any image and turn them into palettes.",
    dot: "#a855f7",
  },
  {
    href: "/color-contrast-checker",
    title: "Contrast Checker",
    desc: "Check text and background contrast against WCAG standards.",
    dot: "#ec4899",
  },
  {
    href: "/color-picker",
    title: "Color Picker",
    desc: "Get HEX, RGB, HSL and CMYK values for any color.",
    dot: "#ef4444",
  },
  {
    href: "/tailwind-colors",
    title: "Tailwind Colors",
    desc: "Preview Tailwind CSS colors on real UI designs.",
    dot: "#f97316",
  },
  {
    href: "/gradient-generator",
    title: "Gradient Generator",
    desc: "Build linear, radial and conic gradients in seconds.",
    dot: "#eab308",
  },
  {
    href: "/image-recolor",
    title: "Image Recolor",
    desc: "Recolor artwork and designs with a fresh palette.",
    dot: "#22c55e",
  },
];

const DISCOVER = [
  { href: "/palettes", label: "List of colors" },
  { href: "/gradients", label: "Browse gradients" },
  { href: "/trending", label: "Trending palettes" },
  { href: "/color-combination-generator", label: "Color combinations" },
  { href: "/color-palettes", label: "Palettes by industry" },
  { href: "/collage-maker", label: "Collage maker" },
];

const COMPANY = [
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "mailto:hello@colorpalettes.site", label: "Contact" },
];

export function ToolsDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onDocClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="nav-link"
      >
        Tools
        <svg
          aria-hidden
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div
          role="menu"
          className="card absolute left-0 z-40 mt-2 w-[min(46rem,calc(100vw-2rem))] p-3 shadow-2xl"
        >
          <div className="grid gap-4 lg:grid-cols-[1.55fr_1fr]">
            <div>
              <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--faint)]">
                Color tools
              </p>
              <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-2">
                {FEATURED.map((t) => (
                  <Link
                    key={t.href}
                    href={t.href}
                    role="menuitem"
                    onClick={() => setOpen(false)}
                    className="flex items-start gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-[var(--surface-soft)]"
                  >
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: t.dot }}
                    />
                    <span>
                      <span className="block text-[15px] font-semibold text-[var(--foreground)]">
                        {t.title}
                      </span>
                      <span className="block text-[13px] leading-snug text-[var(--muted)]">
                        {t.desc}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
              <Link
                href="/#tools"
                onClick={() => setOpen(false)}
                className="mt-1 inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-semibold text-[var(--primary)] hover:bg-[var(--surface-soft)]"
              >
                See all {TOOLS.length} color tools
                <span aria-hidden>→</span>
              </Link>
            </div>

            <div className="grid gap-4 border-t border-[var(--border)] pt-4 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
              <div className="flex flex-col gap-1.5">
                <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--faint)]">
                  Discover
                </p>
                {DISCOVER.map((l) => (
                  <Link
                    key={l.label}
                    href={l.href}
                    role="menuitem"
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-1.5 text-[14px] font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-soft)] hover:text-[var(--primary)]"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-1.5">
                <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--faint)]">
                  Company
                </p>
                {COMPANY.map((l) => (
                  <Link
                    key={l.label}
                    href={l.href}
                    role="menuitem"
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-1.5 text-[14px] font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-soft)] hover:text-[var(--primary)]"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-2.5">
            <span className="text-[13px] text-[var(--muted)]">
              Unlock more tools and early access with Pro.
            </span>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openProModal();
              }}
              className="go-pro-btn"
            >
              <svg
                aria-hidden
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="m12 2 2.9 6.26L21.5 9l-4.75 4.4 1.15 6.6L12 16.8 6.1 20l1.15-6.6L2.5 9l6.6-.74L12 2Z" />
              </svg>
              Go Pro
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
