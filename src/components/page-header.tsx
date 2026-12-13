import type { ReactNode } from "react";

const WHEEL = ["#2563eb", "#06b6d4", "#22c55e", "#eab308", "#f97316", "#ec4899"];

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <header className={`page-header relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[linear-gradient(135deg,var(--surface),var(--surface-soft))] px-6 py-7 sm:px-8 sm:py-9 ${className}`}>
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.18),transparent_68%)]" aria-hidden />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-32 w-32 rounded-full bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.14),transparent_70%)]" aria-hidden />
      <span className="rainbow-bar mb-5 block" aria-hidden />
      <div className="mb-3 flex flex-wrap items-center gap-2.5">
        <span className="color-wheel" aria-hidden>
          {WHEEL.map((color) => (
            <span key={color} style={{ background: color }} />
          ))}
        </span>
        {eyebrow ? <p className="page-eyebrow">{eyebrow}</p> : null}
      </div>
      <h1 className="page-title relative">{title}</h1>
      {description ? <p className="page-lede relative max-w-3xl">{description}</p> : null}
      {children ? <div className="relative mt-5">{children}</div> : null}
    </header>
  );
}
