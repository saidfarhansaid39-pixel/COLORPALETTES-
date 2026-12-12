import Link from "next/link";

export async function Footer() {
  const year = 2026;

  const columns = [
    {
      title: "Tools",
      accent: "footer-accent-blue",
      links: [
        { label: "Color palette generator", href: "/color-palette-generator" },
        { label: "Explore palettes", href: "/palettes" },
        { label: "Image color picker", href: "/image-picker" },
        { label: "Contrast checker", href: "/color-contrast-checker" },
        { label: "Color picker", href: "/color-picker" },
        { label: "Color converter", href: "/color-converter" },
        { label: "Tailwind colors", href: "/tailwind-colors" },
      ],
    },
    {
      title: "Discover",
      accent: "footer-accent-purple",
      links: [
        { label: "Browse gradients", href: "/gradients" },
        { label: "Gradient generator", href: "/gradient-generator" },
        { label: "Color scheme generator", href: "/color-scheme-generator" },
        { label: "Image converter", href: "/image-converter" },
        { label: "Image recolor", href: "/image-recolor" },
        { label: "Collage maker", href: "/collage-maker" },
        { label: "Font generator", href: "/font-generator" },
      ],
    },
    {
      title: "More",
      accent: "footer-accent-pink",
      links: [
        { label: "Inspiration library", href: "/inspiration" },
        { label: "Trending palettes", href: "/trending" },
        { label: "Color palettes by industry", href: "/color-palettes" },
        { label: "Create a palette", href: "/create" },
        { label: "Pricing", href: "/pricing" },
      ],
    },
    {
      title: "Company",
      accent: "footer-accent-orange",
      links: [
        { label: "About", href: "/about" },
        { label: "Terms of service", href: "/terms" },
        { label: "Privacy policy", href: "/privacy" },
        { label: "Contact", href: "mailto:hello@colorpalettes.site" },
      ],
    },
  ];

  return (
    <footer role="contentinfo" className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div
        aria-hidden
        className="h-1 w-full"
        style={{
          background:
            "linear-gradient(90deg,#2563eb,#06b6d4,#22c55e,#eab308,#f97316,#ec4899)",
        }}
      />
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.15fr_2fr]">
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-2.5">
              <span aria-hidden className="logo-mark">
                <span style={{ background: "#06b6d4" }} />
                <span style={{ background: "#3b82f6" }} />
                <span style={{ background: "#ec4899" }} />
                <span style={{ background: "#eab308" }} />
              </span>
              <span className="logo-text logo-text--lg">colorpalettes</span>
            </Link>
            <p className="mt-4 text-base leading-relaxed text-[var(--foreground)]">
              Beautiful hand-picked color palettes with hex, RGB, HSL and CSS
              codes for designers, developers and creatives. Free to browse,
              copy and download.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title} className={`flex flex-col gap-3 ${col.accent}`}>
                <p className="footer-heading">{col.title}</p>
                {col.links.map((link) => (
                  <Link key={link.label} href={link.href} className="footer-link">
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-[var(--muted)]">
            © {year} Color Palettes. Make something colorful!
          </p>
          <div className="flex items-center gap-1.5" aria-hidden>
            {["#06b6d4", "#3b82f6", "#a855f7", "#ec4899", "#f97316", "#eab308", "#22c55e"].map((c) => (
              <span key={c} className="h-3 w-3 rounded-full" style={{ backgroundColor: c }} />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
