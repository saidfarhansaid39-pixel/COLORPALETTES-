import Link from "next/link";

export function Breadcrumbs({
  items,
}: {
  items: { name: string; href?: string }[];
}) {
  const crumbs = [{ name: "Home", href: "/" }, ...items];
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-[var(--faint)]"
    >
      <ol className="flex flex-wrap items-center gap-1.5">
        {crumbs.map((c, i) => (
          <li key={`${c.name}-${i}`} className="flex items-center gap-1.5">
            {i > 0 && (
              <svg aria-hidden width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m9 18 6-6-6-6" />
              </svg>
            )}
            {c.href ? (
              <Link
                href={c.href}
                className="transition-colors hover:text-[var(--foreground)] hover:underline"
              >
                {c.name}
              </Link>
            ) : (
              <span
                aria-current="page"
                className="font-medium text-[var(--foreground)]"
              >
                {c.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
