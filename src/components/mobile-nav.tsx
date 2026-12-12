"use client";

import Link from "next/link";
import { useState } from "react";
import { TOOLS, toolUrl } from "@/lib/tools";
import { openProModal } from "@/components/pro-modal";

type MobileNavProps = {
  account?: React.ReactNode;
};

const MOBILE_LINKS = [
  { href: "/color-palette-generator", label: "Palette generator" },
  { href: "/palettes", label: "Explore palettes" },
  { href: "/color-palettes", label: "Palettes by industry" },
  { href: "/trending", label: "Trending" },
  { href: "/create", label: "Create a palette" },
  { href: "/about", label: "About" },
];

const DISCOVER = [
  { href: "/inspiration", label: "Inspiration" },
  { href: "/palettes", label: "List of colors" },
  { href: "/gradients", label: "Browse gradients" },
  { href: "/color-combination-generator", label: "Color combinations" },
  { href: "/tailwind-colors", label: "Tailwind colors" },
  { href: "/image-converter", label: "Image converter" },
  { href: "/collage-maker", label: "Collage maker" },
];

const DOT_COLORS = [
  "#2563eb",
  "#06b6d4",
  "#7c3aed",
  "#db2777",
  "#ea580c",
  "#eab308",
  "#22c55e",
  "#0d9488",
  "#ef4444",
  "#a855f7",
  "#3b82f6",
  "#ec4899",
  "#f97316",
  "#14b8a6",
  "#8b5cf6",
];

export function MobileNav({ account }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        className="rounded-lg p-2 text-[var(--muted)] transition-colors hover:bg-[var(--surface-soft)] hover:text-[var(--foreground)] lg:hidden"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {open ? (
            <>
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </>
          ) : (
            <>
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </>
          )}
        </svg>
      </button>
      {open && (
        <nav className="fixed inset-0 z-50 flex flex-col gap-2 overflow-y-auto bg-[var(--background)] p-4 lg:hidden">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-[var(--foreground)]">
              Menu
            </span>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="rounded-lg p-2 text-[var(--muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--foreground)]"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            </button>
          </div>

          {MOBILE_LINKS.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-3 text-[19px] font-semibold text-[var(--foreground)] hover:bg-[var(--surface-soft)]"
            >
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: DOT_COLORS[i % DOT_COLORS.length] }}
              />
              {link.label}
            </Link>
          ))}

          <div className="mb-2 mt-4 flex items-center gap-2 px-3">
            <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-[var(--foreground)]">
              Tools
            </span>
            <span className="h-px flex-1 bg-[var(--border)]" />
          </div>
          <div className="grid grid-cols-1 gap-1">
            {TOOLS.map((t, i) => (
              <Link
                key={t.slug}
                href={toolUrl(t.slug)}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-medium text-[var(--foreground)] hover:bg-[var(--surface-soft)]"
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: DOT_COLORS[i % DOT_COLORS.length] }}
                />
                {t.title}
              </Link>
            ))}
          </div>

          <div className="mb-2 mt-4 flex items-center gap-2 px-3">
            <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-[var(--foreground)]">
              Discover
            </span>
            <span className="h-px flex-1 bg-[var(--border)]" />
          </div>
          <div className="grid grid-cols-1 gap-1">
            {DISCOVER.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-medium text-[var(--foreground)] hover:bg-[var(--surface-soft)]"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]" />
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mb-2 mt-4 flex items-center gap-2 px-3">
            <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-[var(--foreground)]">
              Account
            </span>
            <span className="h-px flex-1 bg-[var(--border)]" />
          </div>
          <div className="flex flex-col gap-2 px-3 pb-8">
            {account ?? (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-[15px] font-medium text-[var(--foreground)] hover:bg-[var(--surface-soft)]"
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="btn btn-primary btn-sm"
                >
                  Sign up
                </Link>
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openProModal();
              }}
              className="go-pro-btn mt-1 w-full"
            >
              <svg
                aria-hidden
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="m12 2 2.9 6.26L21.5 9l-4.75 4.4 1.15 6.6L12 16.8 6.1 20l1.15-6.6L2.5 9l6.6-.74L12 2Z" />
              </svg>
              Go Pro
            </button>
            <p className="mt-1 text-[13px] leading-snug text-[var(--muted)]">
              Pro is coming soon. See what is planned and join the waitlist.
            </p>
          </div>
        </nav>
      )}
    </>
  );
}
