import type { ReactNode } from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { RelatedTools } from "@/components/related-links";
import { PageHeader } from "@/components/page-header";
import {
  JsonLd,
  webApplicationJsonLd,
  faqJsonLd,
  breadcrumbJsonLd,
  howToJsonLd,
} from "@/lib/seo";
import type { ToolContent } from "@/lib/seo-data";

export function ToolPage({
  tool,
  content,
  children,
}: {
  tool: { slug: string; title: string; href: string };
  content: ToolContent;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={webApplicationJsonLd({ ...tool, description: content.description })} />
      <JsonLd
        data={breadcrumbJsonLd([{ name: tool.title, href: tool.href }])}
      />
      <JsonLd data={faqJsonLd(content.faqs)} />
      <JsonLd
        data={howToJsonLd({
          name: `How to use the ${content.title}`,
          description: `Step-by-step guide for using the ${content.title} — ${content.description}`,
          steps: content.howTo,
          url: tool.href,
        })}
      />

      <Breadcrumbs items={[{ name: tool.title, href: tool.href }]} />

      <article role="article">
        <PageHeader
          eyebrow="Free color tool"
          title={content.title}
          description={content.intro}
        />

        {children}

        <section className="mt-12 max-w-3xl" aria-labelledby="usecases-heading">
          <h2 id="usecases-heading" className="mb-4 font-display text-2xl font-bold tracking-tight text-[var(--foreground)]">
            When to use the {content.title}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {content.useCases.map((uc) => (
              <div key={uc.title} className="card p-5">
                <h3 className="text-base font-semibold text-[var(--foreground)]">{uc.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">{uc.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 max-w-3xl" aria-labelledby="howto-heading">
          <h2 id="howto-heading" className="mb-4 font-display text-2xl font-bold tracking-tight text-[var(--foreground)]">
            How to use the {content.title}
          </h2>
          <ol className="space-y-3">
            {content.howTo.map((step, i) => (
              <li key={i} className="flex gap-4 text-base text-[var(--muted)]">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border)] font-mono-codes text-xs font-bold text-[var(--foreground)]">
                  {i + 1}
                </span>
                <span className="pt-1 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {content.tips.length > 0 && (
          <section className="mt-12 max-w-3xl" aria-labelledby="tips-heading">
            <h2 id="tips-heading" className="mb-4 font-display text-2xl font-bold tracking-tight text-[var(--foreground)]">
              Tips for getting the most out of the {content.title}
            </h2>
            <ul className="space-y-3">
              {content.tips.map((tip, i) => (
                <li key={i} className="flex gap-3 text-base leading-relaxed text-[var(--muted)]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-12 max-w-3xl" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="mb-4 font-display text-2xl font-bold tracking-tight text-[var(--foreground)]">
            {content.title} — Frequently asked questions
          </h2>
          <div className="card divide-y divide-[var(--border)] overflow-hidden">
            {content.faqs.map((f) => (
              <div key={f.q} className="p-5">
                <h3 className="text-base font-semibold text-[var(--foreground)]">{f.q}</h3>
                <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {content.relatedReading.length > 0 && (
          <section className="mt-12 max-w-3xl" aria-labelledby="related-heading">
            <h2 id="related-heading" className="mb-4 font-display text-2xl font-bold tracking-tight text-[var(--foreground)]">
              Related tools and resources
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {content.relatedReading.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="card card-hover p-4"
                >
                  <p className="text-base font-medium text-[var(--foreground)]">{r.title}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>

      <RelatedTools exclude={tool.slug} />
    </div>
  );
}
