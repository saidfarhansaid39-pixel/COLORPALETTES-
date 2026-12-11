"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  listMyCollections,
  createCollection,
  toggleCollectionPalette,
} from "@/lib/actions";

type Collection = {
  id: number;
  name: string;
  slug: string;
  paletteCount: number;
  saved: boolean;
};

export function SaveToCollection({
  paletteId,
  variant = "card",
}: {
  paletteId: number;
  variant?: "card" | "detail";
}) {
  const [open, setOpen] = useState(false);
  const [collections, setCollections] = useState<Collection[] | null>(null);
  const [newName, setNewName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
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

  async function load() {
    if (collections !== null) return;
    const result = await listMyCollections(paletteId);
    if (Array.isArray(result)) {
      setCollections(result);
    } else {
      setCollections([]);
      setError("login");
    }
  }

  async function onToggle(collection: Collection) {
    setBusy(true);
    const result = await toggleCollectionPalette(collection.id, paletteId);
    setBusy(false);
    if (result && "saved" in result) {
      setCollections((prev) =>
        prev
          ? prev.map((c) =>
              c.id === collection.id
                ? { ...c, saved: result.saved, paletteCount: c.paletteCount + (result.saved ? 1 : -1) }
                : c,
            )
          : prev,
      );
    }
  }

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    const name = newName.trim();
    if (!name) return;
    setBusy(true);
    setError(null);
    const result = await createCollection(name);
    setBusy(false);
    if (result && "error" in result) {
      setError(result.error);
      return;
    }
    if (result) {
      setCollections((prev) => [
        { id: result.id, name: result.name, slug: result.slug, paletteCount: 0, saved: false },
        ...(prev ?? []),
      ]);
      setNewName("");
    }
  }

  function toggleOpen() {
    setOpen((o) => {
      const next = !o;
      if (next) load();
      return next;
    });
  }

  const base =
    variant === "detail"
      ? "inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--muted)] transition-colors hover:bg-[var(--surface-soft)] hover:text-[var(--foreground)]"
      : "inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--faint)] transition-colors hover:bg-[var(--surface-soft)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)] active:scale-95";

  return (
    <div ref={ref} className="relative inline-block">
      <button
        type="button"
        onClick={toggleOpen}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Save to collection"
        title="Save to collection"
        className={base}
      >
        <svg aria-hidden width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
        </svg>
        {variant === "detail" && <span>Save</span>}
      </button>

      {open && (
        <div
          role="menu"
          className="card absolute right-0 z-20 mt-1 w-64 p-2 shadow-xl"
        >
          {error === "login" && collections?.length === 0 ? (
            <div className="px-3 py-4 text-center">
              <p className="text-sm text-[var(--muted)]">
                Log in to save palettes to collections.
              </p>
              <Link
                href="/login"
                className="btn btn-primary btn-sm mt-3"
              >
                Log in
              </Link>
            </div>
          ) : (
            <>
              <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--faint)]">
                Save to
              </p>
              <div className="max-h-48 overflow-y-auto">
                {collections?.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onToggle(c)}
                    disabled={busy}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-[var(--muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--foreground)] disabled:opacity-60"
                  >
                    <span className="truncate">{c.name}</span>
                    <span className="ml-3 flex shrink-0 items-center gap-2 text-xs text-[var(--faint)]">
                      {c.paletteCount}
                      <span className={c.saved ? "text-[var(--foreground)]" : "text-[var(--border-strong)]"}>
                        <svg aria-hidden width="13" height="13" viewBox="0 0 24 24" fill={c.saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                        </svg>
                      </span>
                    </span>
                  </button>
                ))}
                {collections?.length === 0 && !error && (
                  <p className="px-3 py-3 text-sm text-[var(--muted)]">
                    No collections yet — create one below.
                  </p>
                )}
              </div>
              <form onSubmit={onCreate} className="mt-1 border-t border-[var(--border)] p-2">
                <input
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="New collection name"
                  maxLength={40}
                  className="field px-3 py-1.5 text-sm"
                />
                {error && error !== "login" && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>
                )}
                <button
                  type="submit"
                  disabled={busy || !newName.trim()}
                  className="btn btn-primary btn-sm mt-2 w-full"
                >
                  Create collection
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </div>
  );
}
