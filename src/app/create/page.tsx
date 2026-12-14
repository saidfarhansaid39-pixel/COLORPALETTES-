import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { SITE_NAME } from "@/lib/site";
import { CreatePaletteForm } from "@/components/create-palette-form";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  webApplicationJsonLd,
  JsonLd,
} from "@/lib/seo";
import { CREATE_SEO } from "@/lib/seo-data";
import { StyleLinks } from "@/components/related-links";
import { PageHeader } from "@/components/page-header";

type Props = PageProps<"/create">;

export const metadata: Metadata = {
  title: `Create a Palette`,
  description:
    "Build and publish your own color palette with hex codes on Color Palettes.",
  alternates: { canonical: "/create" },
};

export default function CreatePage({ searchParams }: Props) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <JsonLd
        data={webApplicationJsonLd({
          slug: "create",
          title: "Create a Palette",
          description: "Build and publish your own color palette",
        })}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Create", href: "/create" }])} />
      <JsonLd data={faqJsonLd(CREATE_SEO.faqs)} />

      <PageHeader
        eyebrow="Palette studio"
        title="Create a palette"
        description="Pick your colors, give it a name and share it with the world."
      />

      <div className="mx-auto max-w-xl">
        <Suspense
          fallback={
            <div className="h-64 w-full animate-pulse rounded-xl bg-[var(--surface-soft)]" />
          }
        >
          <CreateGate searchParams={searchParams} />
        </Suspense>
      </div>

      <article className="prose-body mx-auto mt-16 max-w-3xl">
        {CREATE_SEO.body.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}

        <section className="mt-12">
          <h2 className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
            Frequently asked questions
          </h2>
          <div className="card divide-y divide-[var(--border)] overflow-hidden">
            {CREATE_SEO.faqs.map((faq, i) => (
              <details key={i} className="group p-5">
                <summary className="cursor-pointer font-semibold text-[var(--foreground)]">
                  {faq.q}
                </summary>
                <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      </article>

      <div className="mx-auto mt-14 max-w-3xl">
        <StyleLinks />
      </div>
    </div>
  );
}

async function CreateGate({ searchParams }: Pick<Props, "searchParams">) {
  const sp = await searchParams;
  const initialColors = parseInitialColors(sp.colors);
  const initialName =
    typeof sp.name === "string" && sp.name.trim() ? sp.name.trim().slice(0, 60) : "";

  const user = await getCurrentUser();
  if (!user) {
    return (
      <div className="card mx-auto max-w-md p-8 text-center">
        <p className="text-lg font-semibold text-[var(--foreground)]">
          You need an account to publish palettes
        </p>
        <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">
          Creating an account takes seconds and lets you save favorites too.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/register" className="btn btn-primary btn-sm">
            Create account
          </Link>
          <Link href="/login" className="btn btn-secondary btn-sm">
            Log in
          </Link>
        </div>
      </div>
    );
  }

  return <CreatePaletteForm initialColors={initialColors} initialName={initialName} />;
}

function parseInitialColors(raw: string | string[] | undefined): string[] {
  if (!raw) return [];
  const list = (Array.isArray(raw) ? raw[0] : raw).split(",");
  const colors = list
    .map((c) => c.trim().replace(/^#/, "").toUpperCase())
    .filter((c) => /^[0-9A-F]{6}$/.test(c))
    .slice(0, 8);
  return colors.length >= 2 ? colors : [];
}
