const AUDIENCES = [
  "Web design",
  "Branding",
  "UI/UX design",
  "Product teams",
  "Illustration",
  "Marketing sites",
  "Presentations",
  "Interior design",
  "Game design",
  "Print",
];

export function SocialProof() {
  return (
    <section
      aria-label="Who uses Color Palettes"
      className="border-y border-[var(--border)] bg-[var(--surface)] py-8"
    >
      <p className="text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--faint)]">
        Built for designers, developers and creative teams
      </p>
      <div className="marquee mt-6" aria-hidden>
        <div className="marquee-track items-center">
          {[...AUDIENCES, ...AUDIENCES].map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="whitespace-nowrap text-base font-semibold tracking-tight text-[var(--muted)] opacity-70 sm:text-lg"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
