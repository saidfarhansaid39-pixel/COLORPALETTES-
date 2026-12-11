import Link from "next/link";

interface SeoInternalLinksProps {
  currentPage: string;
  colorFamily?: string;
  style?: string;
  relatedPages?: { href: string; label: string; description: string }[];
}

const COLOR_PALETTE_LINKS: { href: string; label: string; description: string }[] = [
  { href: "/palettes/blue", label: "Blue palettes", description: "Trusted blue color schemes for SaaS, finance and healthcare" },
  { href: "/palettes/red", label: "Red palettes", description: "Bold red combinations for CTAs, food and entertainment" },
  { href: "/palettes/green", label: "Green palettes", description: "Fresh green palettes for wellness, nature and finance" },
  { href: "/palettes/purple", label: "Purple palettes", description: "Creative purple schemes for beauty, gaming and tech" },
  { href: "/palettes/pink", label: "Pink palettes", description: "Warm pink combinations for fashion, beauty and social brands" },
  { href: "/palettes/teal", label: "Teal palettes", description: "Modern teal schemes for startups, healthcare and SaaS" },
  { href: "/palettes/navy-blue", label: "Navy palettes", description: "Authoritative navy palettes for corporate and luxury brands" },
  { href: "/palettes/orange", label: "Orange palettes", description: "Energetic orange combinations for startups and food brands" },
];

const COLOR_MEANING_LINKS: { href: string; label: string; description: string }[] = [
  { href: "/palettes/pastel", label: "Pastel palettes", description: "Soft, calming pastel color schemes for wellness and children's products" },
  { href: "/palettes/neon", label: "Neon palettes", description: "Electric neon colors for gaming, music and nightlife brands" },
  { href: "/palettes/luxury", label: "Luxury palettes", description: "Rich jewel-tone palettes with gold accents for premium brands" },
  { href: "/palettes/minimalist", label: "Minimalist palettes", description: "Clean neutral palettes with one restrained accent color" },
  { href: "/palettes/modern", label: "Modern palettes", description: "Contemporary palettes with bold primaries and clean neutrals" },
  { href: "/palettes/vintage", label: "Vintage palettes", description: "Nostalgic faded tones for heritage and craft brands" },
  { href: "/palettes/earth-tone", label: "Earth-tone palettes", description: "Warm terracotta, clay and sand palettes for organic brands" },
  { href: "/palettes/dark", label: "Dark palettes", description: "Dramatic dark mode palettes for product launches and gaming" },
];

const TOOL_LINKS: { href: string; label: string; description: string }[] = [
  { href: "/color-palette-generator", label: "Color palette generator", description: "Generate harmonious palettes in 18 styles with CSS and Tailwind export" },
  { href: "/color-picker", label: "Color picker", description: "Pick any color visually and get HEX, RGB, HSL and CMYK values" },
  { href: "/color-converter", label: "Color converter", description: "Convert between HEX, RGB, HSL, HSV and CMYK instantly" },
  { href: "/color-contrast-checker", label: "Contrast checker", description: "Check WCAG contrast ratios and get AA and AAA pass/fail ratings" },
  { href: "/gradient-generator", label: "Gradient generator", description: "Create linear, radial and conic gradients with CSS export" },
  { href: "/brand-color-palette", label: "Brand palette builder", description: "Build a complete brand color system with live UI preview" },
];

const EXPLORE_LINKS: { href: string; label: string; description: string }[] = [
  { href: "/trending", label: "Trending colors", description: "See the most popular hex colors and palettes right now" },
  { href: "/palettes", label: "Browse all palettes", description: "Explore 530,000+ curated color palettes by family and style" },
  { href: "/color-palettes", label: "Industry palettes", description: "Complete color systems for SaaS, ecommerce, healthcare and more" },
  { href: "/color-combination-generator", label: "Color combinations", description: "Generate 2-5 color combinations using harmony rules" },
];

function LinkGroup({
  heading,
  links,
  currentPage,
}: {
  heading: string;
  links: { href: string; label: string; description: string }[];
  currentPage: string;
}) {
  const filtered = links.filter((l) => l.href !== currentPage);
  if (filtered.length === 0) return null;
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
        {heading}
      </h3>
      <ul className="mt-3 space-y-2">
        {filtered.slice(0, 6).map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group block rounded-lg border border-zinc-200 bg-white p-3 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600"
            >
              <p className="text-sm font-medium text-zinc-900 group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-blue-400">
                {link.label}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                {link.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SeoInternalLinks({
  currentPage,
  relatedPages,
}: SeoInternalLinksProps) {
  return (
    <section aria-labelledby="related-pages-heading" className="mt-16 border-t border-zinc-200 pt-10 dark:border-zinc-800">
      <h2
        id="related-pages-heading"
        className="mb-6 text-lg font-semibold text-zinc-900 dark:text-zinc-100"
      >
        Related pages
      </h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <LinkGroup heading="Color palettes" links={COLOR_PALETTE_LINKS} currentPage={currentPage} />
        <LinkGroup heading="Color meanings" links={COLOR_MEANING_LINKS} currentPage={currentPage} />
        <LinkGroup heading="Tools" links={TOOL_LINKS} currentPage={currentPage} />
        <LinkGroup heading="Explore" links={EXPLORE_LINKS} currentPage={currentPage} />
      </div>

      {relatedPages && relatedPages.length > 0 && (
        <div className="mt-8">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
            You might also like
          </h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="group rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600"
              >
                <p className="text-sm font-medium text-zinc-900 group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-blue-400">
                  {page.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {page.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
