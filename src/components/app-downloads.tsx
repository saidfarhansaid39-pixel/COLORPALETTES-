const DOWNLOADS = [
  {
    icon: "📱",
    name: "iOS App",
    description: "Pick colors from your camera and save palettes on the go.",
  },
  {
    icon: "🎨",
    name: "Figma Plugin",
    description: "Browse and apply palettes directly inside your Figma files.",
  },
  {
    icon: "🧩",
    name: "Adobe Extension",
    description: "Access palettes in Photoshop, Illustrator, and more.",
  },
  {
    icon: "🌐",
    name: "Chrome Extension",
    description: "Extract colors from any webpage with one click.",
  },
] as const;

export function AppDownloads() {
  return (
    <section
      id="apps"
      aria-labelledby="apps-heading"
      className="border-y border-[var(--border)] bg-[var(--surface)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="mb-8 text-center">
          <p className="section-label mb-2">Plugins and apps</p>
          <h2 id="apps-heading" className="section-title">
            Works where you design
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-[var(--muted)]">
            Take your palettes with you across every tool and platform.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DOWNLOADS.map((item) => (
            <div key={item.name} className="card card-hover flex flex-col p-6">
              <span className="text-3xl" aria-hidden>
                {item.icon}
              </span>
              <h3 className="mt-4 text-sm font-semibold text-[var(--foreground)]">
                {item.name}
              </h3>
              <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[var(--muted)]">
                {item.description}
              </p>
              <span className="mt-5 inline-flex w-fit items-center rounded-full border border-[var(--border)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--faint)]">
                Coming soon
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
