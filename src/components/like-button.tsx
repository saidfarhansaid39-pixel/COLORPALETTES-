"use client";

import { useEffect, useState, useTransition } from "react";
import { toggleLike } from "@/lib/actions";

export function LikeButton({
  paletteId,
  initialCount,
  initialLiked,
  liveCount,
  variant = "card",
}: {
  paletteId: number;
  initialCount: number;
  initialLiked: boolean;
  liveCount?: number;
  variant?: "card" | "detail";
}) {
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialCount);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (typeof liveCount === "number" && !isPending) {
      setCount(liveCount);
    }
  }, [liveCount, isPending]);

  function onClick() {
    if (isPending) return;
    const next = !liked;
    setLiked(next);
    setCount((c) => c + (next ? 1 : -1));
    startTransition(async () => {
      try {
        const result = await toggleLike(paletteId);
        setLiked(result.liked);
        setCount(result.count);
      } catch {
        setLiked(!next);
        setCount((c) => c - (next ? 1 : -1));
      }
    });
  }

  const base =
    variant === "detail"
      ? "inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium transition-colors"
      : "inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]";

  const active = liked
    ? "text-red-500 dark:text-red-400"
    : "text-[var(--muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--foreground)]";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={liked}
      aria-label={liked ? "Unlike this palette" : "Like this palette"}
      className={`${base} ${active} active:scale-95 transition-transform`}
    >
      <svg
        aria-hidden
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill={liked ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
      <span>{count.toLocaleString()}</span>
    </button>
  );
}
