"use client";

import { useState, useRef, useEffect } from "react";
import { downloadSvg, downloadPng, downloadCss, downloadTailwind, downloadPdf } from "@/lib/download";

const ITEMS = [
  { key: "png", label: "Download PNG" },
  { key: "svg", label: "Download SVG" },
  { key: "css", label: "Download CSS" },
  { key: "tailwind", label: "Tailwind config" },
  { key: "pdf", label: "Download PDF" },
] as const;

export function DownloadMenu({
  name,
  colors,
  variant = "card",
}: {
  name: string;
  colors: string[];
  variant?: "card" | "detail";
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onDocClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [open]);

  function handle(key: (typeof ITEMS)[number]["key"]) {
    switch (key) {
      case "png":
        downloadPng(name, colors);
        break;
      case "svg":
        downloadSvg(name, colors);
        break;
      case "css":
        downloadCss(name, colors);
        break;
      case "tailwind":
        downloadTailwind(name, colors);
        break;
      case "pdf":
        downloadPdf(name, colors);
        break;
    }
    setOpen(false);
  }

  const base =
    variant === "detail"
      ? "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--muted)] transition-colors hover:bg-[var(--surface-soft)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
      : "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--muted)] transition-colors hover:bg-[var(--surface-soft)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Download ${name}`}
        title="Download"
        className={base}
      >
        <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
        </svg>
      </button>
      {open && (
        <div
          role="menu"
          className="card absolute right-0 z-20 mt-1 w-44 overflow-hidden py-1 shadow-xl"
        >
          {ITEMS.map((item) => (
            <button
              key={item.key}
              type="button"
              role="menuitem"
              onClick={() => handle(item.key)}
              className="flex w-full items-center px-3 py-2 text-left text-sm text-[var(--muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--foreground)]"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
