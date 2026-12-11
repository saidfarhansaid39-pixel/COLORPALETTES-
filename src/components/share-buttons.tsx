"use client";

import { useState } from "react";

export function ShareButtons({
  url,
  title,
  media,
}: {
  url: string;
  title: string;
  media?: string;
}) {
  const [copied, setCopied] = useState(false);

  const pinterest = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(
    url,
  )}&media=${encodeURIComponent(media ?? url)}&description=${encodeURIComponent(
    title,
  )}`;
  const twitter = `https://twitter.com/intent/tweet?url=${encodeURIComponent(
    url,
  )}&text=${encodeURIComponent(title)}`;
  const facebook = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    url,
  )}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  }

  const iconBase =
    "inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-2 text-sm font-medium text-[var(--muted)] transition-colors hover:bg-[var(--surface-soft)] hover:text-[var(--foreground)]";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a href={pinterest} target="_blank" rel="noopener noreferrer" className={iconBase}>
        <span className="text-red-600 dark:text-red-400" aria-hidden>P</span>
        Pinterest
      </a>
      <a href={twitter} target="_blank" rel="noopener noreferrer" className={iconBase}>
        <span className="text-[var(--muted)]" aria-hidden>𝕏</span>
        Post
      </a>
      <a href={facebook} target="_blank" rel="noopener noreferrer" className={iconBase}>
        <span className="text-blue-600" aria-hidden>f</span>
        Share
      </a>
      <button type="button" onClick={copyLink} className={iconBase}>
        {copied ? "Link copied!" : "Copy link"}
      </button>
    </div>
  );
}
