import Link from "next/link";
import { TOOLS, toolUrl } from "@/lib/tools";
import { INDUSTRY_SLUGS, industryContent } from "@/lib/seo-data";

export function RelatedTools({ exclude }: { exclude?: string }) {
  const tools = TOOLS.filter((t) => t.slug !== exclude).slice(0, 5);
  return (
    <section aria-labelledby="related-tools-heading" className="mt-12">
      <h2 id="related-tools-heading" className="mb-4 text-lg font-semibold tracking-tight text-[var(--foreground)]">
        More color tools
      </h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t) => (
          <Link key={t.slug} href={toolUrl(t.slug)} className="card card-hover p-4">
            <p className="font-medium text-[var(--foreground)]">{t.title}</p>
            <p className="mt-1 text-sm text-[var(--muted)]">{t.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function ColorFamilyLinks() {
  const families = [
    { name: "Blue", url: "/palettes/blue" },
    { name: "Red", url: "/palettes/red" },
    { name: "Orange", url: "/palettes/orange" },
    { name: "Yellow", url: "/palettes/yellow" },
    { name: "Green", url: "/palettes/green" },
    { name: "Teal", url: "/palettes/teal" },
    { name: "Navy", url: "/palettes/navy-blue" },
    { name: "Purple", url: "/palettes/purple" },
    { name: "Pink", url: "/palettes/pink" },
    { name: "Brown", url: "/palettes/brown" },
    { name: "Beige", url: "/palettes/beige" },
    { name: "Gold", url: "/palettes/gold" },
    { name: "Grey", url: "/palettes/grey" },
    { name: "Black", url: "/palettes/black" },
    { name: "White", url: "/palettes/white" },
  ];
  return (
    <section aria-labelledby="families-heading" className="mt-14">
      <h2 id="families-heading" className="mb-4 text-lg font-semibold tracking-tight text-[var(--foreground)]">
        Browse color palettes by color
      </h2>
      <div className="flex flex-wrap gap-2">
        {families.map((f) => (
          <Link key={f.url} href={f.url} className="chip">
            {f.name}
          </Link>
        ))}
      </div>
    </section>
  );
}

export function StyleLinks() {
  const styles = [
    { name: "Pastel", url: "/palettes/pastel" },
    { name: "Neon", url: "/palettes/neon" },
    { name: "Luxury", url: "/palettes/luxury" },
    { name: "Minimalist", url: "/palettes/minimalist" },
    { name: "Modern", url: "/palettes/modern" },
    { name: "Vintage", url: "/palettes/vintage" },
    { name: "Retro", url: "/palettes/retro" },
    { name: "Natural", url: "/palettes/natural" },
    { name: "Earth Tone", url: "/palettes/earth-tone" },
    { name: "Warm", url: "/palettes/warm" },
    { name: "Cool", url: "/palettes/cool" },
    { name: "Neutral", url: "/palettes/neutral" },
    { name: "Dark", url: "/palettes/dark" },
    { name: "Light", url: "/palettes/light" },
    { name: "Aesthetic", url: "/palettes/aesthetic" },
  ];
  return (
    <section aria-labelledby="styles-heading" className="mt-12">
      <h2 id="styles-heading" className="mb-4 text-lg font-semibold tracking-tight text-[var(--foreground)]">
        Browse palettes by style
      </h2>
      <div className="flex flex-wrap gap-2">
        {styles.map((s) => (
          <Link key={s.url} href={s.url} className="chip">
            {s.name}
          </Link>
        ))}
      </div>
    </section>
  );
}

export function IndustryLinks() {
  const industries = INDUSTRY_SLUGS.map((slug) => ({
    name: industryContent(slug)?.title ?? slug,
    url: `/color-palettes/${slug}`,
  }));

  return (
    <section aria-labelledby="industry-heading" className="mt-12">
      <h2 id="industry-heading" className="mb-4 text-lg font-semibold tracking-tight text-[var(--foreground)]">
        Industry color palettes
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {industries.map((i) => (
          <Link key={i.url} href={i.url} className="card card-hover px-4 py-3 text-sm font-medium text-[var(--foreground)]">
            {i.name}
          </Link>
        ))}
      </div>
    </section>
  );
}

export function SectionHeading({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mb-4 text-lg font-semibold tracking-tight text-[var(--foreground)]">
      {children}
    </h2>
  );
}
