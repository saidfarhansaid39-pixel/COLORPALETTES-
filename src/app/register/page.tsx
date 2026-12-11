import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = {
  title: `Create account`,
  description: "Create a free account on Color Palettes.",
  robots: { index: false, follow: false },
};

function safeNextPath(value: string | string[] | undefined): string | undefined {
  const v = Array.isArray(value) ? value[0] : value;
  if (!v || !v.startsWith("/") || v.startsWith("//")) return undefined;
  return v;
}

async function RegisterForm({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const params = await searchParams;
  const next = safeNextPath(params.next);
  return <AuthForm mode="register" next={next} />;
}

export default function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center px-4 py-16">
      <span className="rainbow-bar mb-5 block" aria-hidden />
      <h1 className="mb-1 text-3xl font-extrabold tracking-tight text-[var(--foreground)]">
        Create your account
      </h1>
      <p className="mb-6 text-base text-[var(--muted)]">
        Save your favorite palettes and publish your own.
      </p>
      <Suspense fallback={<div className="h-80 w-full max-w-sm animate-pulse rounded-xl bg-[var(--surface-soft)]" />}>
        <RegisterForm searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
