import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-24 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl shadow-sm" aria-hidden>
        <span className="flex h-full w-full overflow-hidden rounded-xl">
          <span className="flex-1" style={{ background: "#FF6B6B" }} />
          <span className="flex-1" style={{ background: "#FFD93D" }} />
          <span className="flex-1" style={{ background: "#6BCB77" }} />
          <span className="flex-1" style={{ background: "#4D96FF" }} />
        </span>
      </div>
      <p className="mt-6 text-6xl font-bold text-zinc-900 dark:text-zinc-50">
        404
      </p>
      <p className="mt-2 text-lg font-medium text-zinc-700 dark:text-zinc-300">
        This palette page doesn&apos;t exist
      </p>
      <p className="mt-1 max-w-sm text-sm text-zinc-500 dark:text-zinc-400">
        The color scheme you&apos;re looking for may have been removed or the
        link is broken.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        Browse palettes
      </Link>
    </div>
  );
}
