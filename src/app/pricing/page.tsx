import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SITE_URL } from "@/lib/site";
import { breadcrumbJsonLd, faqJsonLd, JsonLd } from "@/lib/seo";
import { PageHeader } from "@/components/page-header";
import { getPublicProPrices, paddleConfigured } from "@/lib/paddle";
import { CheckoutButton } from "@/components/billing-actions";

export const metadata: Metadata = {
  title: "Pricing — Free Color Tools and Pro",
  description:
    "Color Palettes is free to use. Compare the Free plan with Pro, see what's included, and upgrade securely with Paddle when Pro is enabled.",
  alternates: { canonical: `${SITE_URL}/pricing` },
};

const FREE_FEATURES = [
  "Browse 530,000+ color palettes",
  "Palette generator with spacebar shortcuts",
  "Copy HEX, RGB, HSL and CSS values",
  "Download palettes as PNG, SVG, PDF, CSS and Tailwind",
  "Image picker, image converter and image recolor",
  "Contrast checker and color picker",
  "Save palettes and organize public collections",
  "No credit card required",
];

const PRO_FEATURES = [
  "Everything in the Free plan",
  "Pro badge on your public profile",
  "Priority feature requests and feedback",
  "Support independent development",
  "Early access to new tools as they ship",
];

const COMPARISON = [
  { feature: "Browse all color palettes", free: true, pro: true },
  { feature: "Palette generator", free: true, pro: true },
  { feature: "Copy HEX, RGB, HSL and CSS", free: true, pro: true },
  { feature: "PNG, SVG, PDF, CSS and Tailwind exports", free: true, pro: true },
  { feature: "Image picker, converter and recolor", free: true, pro: true },
  { feature: "Contrast checker and color picker", free: true, pro: true },
  { feature: "Save palettes and create collections", free: true, pro: true },
  { feature: "Pro profile badge", free: false, pro: true },
  { feature: "Priority feature requests", free: false, pro: true },
  { feature: "Early access to new tools", free: false, pro: true },
];

function Check() {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" className="shrink-0">
      <path d="m5 12 5 5L20 7" />
    </svg>
  );
}

async function CheckoutNotice({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string }>;
}) {
  const params = await searchParams;
  if (params.checkout !== "cancelled") return null;
  return (
    <p role="status" className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
      Checkout was canceled. No charge was made.
    </p>
  );
}

export default async function PricingPage({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string }>;
}) {
  const configured = paddleConfigured();
  const prices = configured ? await getPublicProPrices() : [];
  const monthly = prices.find((p) => p.interval === "month");
  const yearly = prices.find((p) => p.interval === "year");
  const hasPrices = Boolean(monthly || yearly);

  const faqs = [
    {
      q: "Is Color Palettes free?",
      a: "Yes. Browsing palettes, generating colors, copying values and exporting palettes are free. Saving palettes and creating collections needs a free account.",
    },
    {
      q: "How does Pro billing work?",
      a: hasPrices
        ? "Pro is billed through Paddle. You can choose a monthly or yearly plan, and manage or cancel your subscription from your profile billing area."
        : "Pro checkout is not enabled on this deployment yet. When enabled, billing will be handled securely by Paddle and you'll be able to manage or cancel from your profile.",
    },
    {
      q: "Can I cancel Pro?",
      a: "Yes. When Pro is active, use the Manage billing button on your profile to cancel, update payment details, or manage your plan through Paddle.",
    },
    {
      q: "Will the free plan stay free?",
      a: "Yes. The core palette browsing, generation, copy and export tools stay free. Pro adds optional extras and supports development.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <JsonLd data={breadcrumbJsonLd([{ name: "Pricing", href: "/pricing" }])} />
      <JsonLd data={faqJsonLd(faqs)} />

      <PageHeader
        eyebrow="Pricing"
        title="Free color tools, with Pro when you need more"
        description="Everything you need to explore, create and export color palettes is free. Pro adds optional extras and supports independent development."
      />

      <Suspense fallback={null}>
        <CheckoutNotice searchParams={searchParams} />
      </Suspense>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="card flex flex-col p-6 sm:p-8" aria-labelledby="free-plan">
          <div className="flex items-center justify-between gap-3">
            <h2 id="free-plan" className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Free</h2>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
              Free forever
            </span>
          </div>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">
            For designers, developers and anyone who loves color. All the core tools, no card needed.
          </p>
          <p className="mt-5 flex items-baseline gap-1.5">
            <span className="text-5xl font-extrabold tracking-tight text-[var(--foreground)]">$0</span>
            <span className="text-sm font-medium text-[var(--muted)]">/ forever</span>
          </p>
          <ul className="mt-6 flex flex-col gap-3">
            {FREE_FEATURES.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-[15px] leading-snug text-[var(--foreground)]">
                <Check />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-2 sm:flex-row">
            <Link href="/register?next=/pricing" className="btn btn-primary flex-1">Create free account</Link>
            <Link href="/palettes" className="btn btn-secondary flex-1">Browse palettes</Link>
          </div>
        </section>

        <section className="card relative flex flex-col overflow-hidden p-6 sm:p-8" aria-labelledby="pro-plan">
          <div aria-hidden className="absolute inset-x-0 top-0 h-1.5" style={{ background: "linear-gradient(90deg,#2563eb,#06b6d4,#22c55e,#eab308,#f97316,#ec4899)" }} />
          <div className="flex items-center justify-between gap-3">
            <h2 id="pro-plan" className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Pro</h2>
            <span className="rounded-full bg-[#f3e8ff] px-3 py-1 text-[12px] font-bold uppercase tracking-[0.12em] text-[#7e22ce] dark:bg-[#241235] dark:text-[#d8b4fe]">
              {hasPrices ? "Pro" : "Setup required"}
            </span>
          </div>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">
            Optional extras for people who want to support the project and shape what comes next.
          </p>

          {hasPrices ? (
            <div className="mt-5 space-y-2">
              {monthly ? (
                <p className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold tracking-tight text-[var(--foreground)]">{monthly.label}</span>
                  <span className="text-sm font-medium text-[var(--muted)]">/ month</span>
                </p>
              ) : null}
              {yearly ? (
                <p className="text-sm text-[var(--muted)]">
                  or <span className="font-semibold text-[var(--foreground)]">{yearly.label}</span> / year
                </p>
              ) : null}
            </div>
          ) : (
            <div className="mt-5 space-y-2">
              <p className="flex items-baseline gap-1.5">
                <span className="text-4xl font-extrabold tracking-tight text-[var(--foreground)]">$3</span>
                <span className="text-sm font-medium text-[var(--muted)]">/ month</span>
              </p>
              <p className="text-[13px] leading-relaxed text-[var(--muted)]">
                Checkout will be enabled when Paddle is configured. Until then, you can join the waitlist.
              </p>
            </div>
          )}

          <ul className="mt-6 flex flex-col gap-3">
            {PRO_FEATURES.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-[15px] leading-snug text-[var(--foreground)]">
                <Check />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3">
            {hasPrices ? (
              <>
                {monthly ? <CheckoutButton interval="month" label={`Get Pro monthly — ${monthly.label}`} /> : null}
                {yearly ? <CheckoutButton interval="year" label={`Get Pro yearly — ${yearly.label}`} className="btn btn-secondary w-full" /> : null}
                <p className="text-[13px] leading-snug text-[var(--muted)]">
                  Secure checkout by Paddle. You can cancel or manage billing from your profile after subscribing.
                </p>
              </>
            ) : (
              <>
                <a href="mailto:hello@colorpalettes.site?subject=Pro%20waitlist" className="go-pro-btn w-full">
                  <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="m12 2 2.9 6.26L21.5 9l-4.75 4.4 1.15 6.6L12 16.8 6.1 20l1.15-6.6L2.5 9l6.6-.74L12 2Z" />
                  </svg>
                  Join the Pro waitlist
                </a>
                <p className="text-[13px] leading-snug text-[var(--muted)]">
                  Admin setup: add <code className="font-mono text-[12px]">PADDLE_API_KEY</code>, <code className="font-mono text-[12px]">NEXT_PUBLIC_PADDLE_CLIENT_TOKEN</code>, <code className="font-mono text-[12px]">PADDLE_WEBHOOK_SECRET</code>, and Paddle price IDs.
                </p>
              </>
            )}
          </div>
        </section>
      </div>

      <section className="mt-14" aria-labelledby="compare-plans">
        <h2 id="compare-plans" className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">Compare plans</h2>
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left text-[15px]">
            <caption className="sr-only">Feature comparison between the Free and Pro plans</caption>
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface-soft)]">
                <th scope="col" className="px-4 py-3 font-semibold text-[var(--foreground)]">Feature</th>
                <th scope="col" className="px-4 py-3 text-center font-semibold text-[var(--foreground)]">Free</th>
                <th scope="col" className="px-4 py-3 text-center font-semibold text-[var(--foreground)]">Pro</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.feature} className="border-b border-[var(--border)] last:border-0">
                  <th scope="row" className="px-4 py-3 font-medium text-[var(--foreground)]">{row.feature}</th>
                  <td className="px-4 py-3 text-center">{row.free ? <span className="inline-flex justify-center"><Check /><span className="sr-only">Included</span></span> : <span className="text-[var(--faint)]" aria-label="Not included">—</span>}</td>
                  <td className="px-4 py-3 text-center">{row.pro ? <span className="inline-flex justify-center"><Check /><span className="sr-only">Included</span></span> : <span className="text-[var(--faint)]" aria-label="Not included">—</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-14 max-w-3xl" aria-labelledby="pricing-faq">
        <h2 id="pricing-faq" className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">Pricing questions</h2>
        <div className="card divide-y divide-[var(--border)] overflow-hidden">
          {faqs.map((faq) => (
            <details key={faq.q} className="group p-5">
              <summary className="cursor-pointer font-semibold text-[var(--foreground)]">{faq.q}</summary>
              <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
