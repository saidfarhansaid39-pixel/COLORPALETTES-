import Link from "next/link";

export function ExtensionPromoButton({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/#apps"
      className={
        compact
          ? "inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border)] px-4 text-sm font-semibold text-[var(--muted)] transition-colors hover:bg-[var(--surface-soft)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
          : "inline-flex h-11 items-center gap-2.5 rounded-xl border border-[var(--border)] px-6 text-sm font-semibold text-[var(--muted)] transition-colors hover:bg-[var(--surface-soft)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
      }
    >
      <svg aria-hidden className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 3 9 15M21 3l-6.5 13.5L9 15l-1.5 5.5L3 17z" />
      </svg>
      Color picker extension — coming soon
    </Link>
  );
}
