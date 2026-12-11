import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = {
  title: `Log in`,
  description: "Log in to your Color Palettes account.",
  robots: { index: false, follow: false },
};

function safeNextPath(value: string | string[] | undefined): string | undefined {
  const v = Array.isArray(value) ? value[0] : value;
  if (!v || !v.startsWith("/") || v.startsWith("//")) return undefined;
  return v;
}

async function LoginForm({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const params = await searchParams;
  const next = safeNextPath(params.next);
  return <AuthForm mode="login" next={next} />;
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center px-4 py-16">
      <span className="rainbow-bar mb-5 block" aria-hidden />
      <h1 className="mb-6 text-3xl font-extrabold tracking-tight text-[var(--foreground)]">
        Welcome back
      </h1>
      <Suspense fallback={<div className="h-72 w-full max-w-sm animate-pulse rounded-xl bg-[var(--surface-soft)]" />}>
        <LoginForm searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
