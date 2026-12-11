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
    <header className={`page-header ${className}`}>
      <span className="rainbow-bar mb-5 block" aria-hidden />
      <div className="mb-3 flex flex-wrap items-center gap-2.5">
        <span className="color-wheel" aria-hidden>
          {WHEEL.map((color) => (
            <span key={color} style={{ background: color }} />
          ))}
        </span>
        {eyebrow ? <p className="page-eyebrow">{eyebrow}</p> : null}
      </div>
      <h1 className="page-title">{title}</h1>
      {description ? <p className="page-lede">{description}</p> : null}
      {children}
    </header>
  );
}
