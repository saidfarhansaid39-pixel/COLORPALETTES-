import Link from "next/link";
import { TOOLS, toolUrl } from "@/lib/tools";
import { INDUSTRY_SLUGS, industryContent } from "@/lib/seo-data";

export function RelatedTools({ exclude }: { exclude?: string }) {
  const tools = TOOLS.filter((t) => t.slug !== exclude).slice(0, 6);
  return (
    <section aria-labelledby="related-tools-heading" className="mt-14">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="section-label mb-2">More to explore</p>
          <h2 id="related-tools-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
            More color tools
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">Pick a tool, test a palette, and keep your workflow moving.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t, i) => {
          const accents = ["#2563EB", "#EC4899", "#F59E0B", "#10B981", "#8B5CF6", "#EF4444"];
          const accent = accents[i % accents.length];
          return (
            <Link key={t.slug} href={toolUrl(t.slug)} className="card card-hover group relative overflow-hidden p-5">
              <div className="absolute right-0 top-0 h-20 w-20 -translate-y-6 translate-x-6 rounded-full opacity-15 transition-transform group-hover:scale-125" style={{ backgroundColor: accent }} />
              <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold text-white shadow-sm" style={{ backgroundColor: accent }}>
                {t.title.slice(0, 1)}
              </span>
              <p className="font-semibold text-[var(--foreground)]">{t.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{t.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold" style={{ color: accent }}>
                Open tool <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function ColorFamilyLinks() {
  const families = [
    { name: "Blue", url: "/palettes/blue", color: "#2563EB" },
    { name: "Red", url: "/palettes/red", color: "#EF4444" },
    { name: "Orange", url: "/palettes/orange", color: "#F97316" },
    { name: "Yellow", url: "/palettes/yellow", color: "#EAB308" },
    { name: "Green", url: "/palettes/green", color: "#22C55E" },
    { name: "Teal", url: "/palettes/teal", color: "#14B8A6" },
    { name: "Navy", url: "/palettes/navy-blue", color: "#1E3A5F" },
    { name: "Purple", url: "/palettes/purple", color: "#8B5CF6" },
    { name: "Pink", url: "/palettes/pink", color: "#EC4899" },
    { name: "Brown", url: "/palettes/brown", color: "#92400E" },
    { name: "Beige", url: "/palettes/beige", color: "#D6C7A1" },
    { name: "Gold", url: "/palettes/gold", color: "#D4A017" },
    { name: "Grey", url: "/palettes/grey", color: "#6B7280" },
    { name: "Black", url: "/palettes/black", color: "#111827" },
    { name: "White", url: "/palettes/white", color: "#F8FAFC" },
  ];
  return (
    <section aria-labelledby="families-heading" className="mt-14">
      <p className="section-label mb-2">Browse by color</p>
      <h2 id="families-heading" className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
        Browse color palettes by color
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {families.map((f) => (
          <Link key={f.url} href={f.url} className="card card-hover group flex items-center gap-3 p-3">
            <span
              className="h-10 w-10 shrink-0 rounded-xl border border-black/10 shadow-sm transition-transform group-hover:scale-105"
              style={{ backgroundColor: f.color }}
            />
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-[var(--foreground)]">{f.name}</span>
              <span className="block text-[11px] text-[var(--faint)]">Palettes</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function StyleLinks() {
  const styles = [
    { name: "Pastel", url: "/palettes/pastel", colors: ["#FBCFE8", "#BFDBFE", "#BBF7D0"] },
    { name: "Neon", url: "/palettes/neon", colors: ["#22D3EE", "#A3E635", "#F472B6"] },
    { name: "Luxury", url: "/palettes/luxury", colors: ["#1C1917", "#C6A15B", "#F5F5F4"] },
    { name: "Minimalist", url: "/palettes/minimalist", colors: ["#111827", "#E5E7EB", "#FFFFFF"] },
    { name: "Modern", url: "/palettes/modern", colors: ["#2563EB", "#0F172A", "#F8FAFC"] },
    { name: "Vintage", url: "/palettes/vintage", colors: ["#B45309", "#D6C7A1", "#7C2D12"] },
    { name: "Retro", url: "/palettes/retro", colors: ["#F97316", "#14B8A6", "#FDE68A"] },
    { name: "Natural", url: "/palettes/natural", colors: ["#65A30D", "#A3A380", "#F5F5DC"] },
    { name: "Earth Tone", url: "/palettes/earth-tone", colors: ["#78350F", "#A16207", "#D6D3D1"] },
    { name: "Warm", url: "/palettes/warm", colors: ["#EF4444", "#F97316", "#F59E0B"] },
    { name: "Cool", url: "/palettes/cool", colors: ["#3B82F6", "#06B6D4", "#8B5CF6"] },
    { name: "Neutral", url: "/palettes/neutral", colors: ["#D4D4D4", "#A3A3A3", "#525252"] },
    { name: "Dark", url: "/palettes/dark", colors: ["#0F172A", "#334155", "#111827"] },
    { name: "Light", url: "/palettes/light", colors: ["#FFFFFF", "#F1F5F9", "#E2E8F0"] },
    { name: "Aesthetic", url: "/palettes/aesthetic", colors: ["#C4B5FD", "#FBCFE8", "#FDE68A"] },
  ];
  return (
    <section aria-labelledby="styles-heading" className="mt-14">
      <p className="section-label mb-2">Browse by style</p>
      <h2 id="styles-heading" className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
        Browse palettes by style
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {styles.map((s) => (
          <Link key={s.url} href={s.url} className="card card-hover group overflow-hidden">
            <div className="flex h-10">
              {s.colors.map((c, i) => (
                <span key={i} className="flex-1" style={{ backgroundColor: c }} />
              ))}
            </div>
            <div className="px-3 py-3">
              <p className="text-sm font-semibold text-[var(--foreground)]">{s.name}</p>
              <p className="mt-0.5 text-[11px] text-[var(--faint)]">Color palettes</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function IndustryLinks() {
  const industries = INDUSTRY_SLUGS.map((slug) => {
    const content = industryContent(slug);
    return {
      name: content?.title ?? slug,
      url: `/color-palettes/${slug}`,
      colors: (content?.roles ?? []).slice(0, 4).map((r) => `#${r.hex}`),
      tagline: content?.tagline ?? "",
    };
  });

  return (
    <section aria-labelledby="industry-heading" className="mt-14">
      <div className="mb-5">
        <p className="section-label mb-2">Browse by industry</p>
        <h2 id="industry-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
          Industry color palettes
        </h2>
        <p className="mt-2 text-sm text-[var(--muted)]">Explore palettes tailored to real use cases, with ready-to-use color roles.</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((i) => (
          <Link key={i.url} href={i.url} className="card card-hover group overflow-hidden">
            <div className="flex h-2.5">
              {(i.colors.length > 0 ? i.colors : ["#2563EB", "#94A3B8", "#F8FAFC"]).map((c, idx) => (
                <span key={idx} className="flex-1" style={{ backgroundColor: c }} />
              ))}
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[var(--foreground)]">{i.name}</p>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--muted)]">{i.tagline}</p>
                </div>
                <span className="mt-0.5 text-[var(--faint)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--primary)]" aria-hidden>→</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function SectionHeading({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <span className="mb-2 block h-1 w-12 rounded-full bg-[linear-gradient(90deg,#2563EB,#EC4899,#F59E0B)]" aria-hidden />
      <h2 id={id} className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
        {children}
      </h2>
    </div>
  );
}
