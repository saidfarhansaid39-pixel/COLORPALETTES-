import "server-only";
import { unstable_cache } from "next/cache";
import { SITE_URL } from "@/lib/site";

export type BillingInterval = "month" | "year";

export type PublicProPrice = {
  id: string;
  interval: BillingInterval;
  amount: number;
  currency: string;
  label: string;
};

type PaddlePrice = {
  id: string;
  status?: string;
  unit_price?: { amount?: string; currency_code?: string };
  billing_cycle?: { interval?: string; frequency?: number } | null;
};

function paddleEnv(): "sandbox" | "production" {
  const raw = (process.env.PADDLE_ENV || process.env.NEXT_PUBLIC_PADDLE_ENV || "sandbox")
    .trim()
    .toLowerCase();
  return raw === "production" || raw === "live" ? "production" : "sandbox";
}

export function paddleApiBase(): string {
  return paddleEnv() === "production"
    ? "https://api.paddle.com"
    : "https://sandbox-api.paddle.com";
}

export function paddleApiKey(): string | null {
  const key = process.env.PADDLE_API_KEY?.trim();
  return key || null;
}

export function paddleWebhookSecret(): string | null {
  const secret = process.env.PADDLE_WEBHOOK_SECRET?.trim();
  return secret || null;
}

export function paddleClientToken(): string | null {
  const token = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN?.trim();
  return token || null;
}

export function paddleConfigured(): boolean {
  return Boolean(
    paddleApiKey() &&
      paddleClientToken() &&
      (process.env.PADDLE_PRICE_MONTHLY?.trim() || process.env.PADDLE_PRICE_YEARLY?.trim()),
  );
}

export function paddleWebhookConfigured(): boolean {
  return Boolean(paddleApiKey() && paddleWebhookSecret());
}

export function priceIdForInterval(interval: BillingInterval): string | null {
  const id =
    interval === "month"
      ? process.env.PADDLE_PRICE_MONTHLY?.trim()
      : process.env.PADDLE_PRICE_YEARLY?.trim();
  return id || null;
}

export function intervalForPriceId(priceId: string | null | undefined): BillingInterval | null {
  if (!priceId) return null;
  if (priceId === process.env.PADDLE_PRICE_MONTHLY?.trim()) return "month";
  if (priceId === process.env.PADDLE_PRICE_YEARLY?.trim()) return "year";
  return null;
}

function formatAmount(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency.toUpperCase(),
      minimumFractionDigits: amount % 100 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(amount / 100);
  } catch {
    return `${(amount / 100).toFixed(2)} ${currency.toUpperCase()}`;
  }
}

export async function paddleFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const key = paddleApiKey();
  if (!key) throw new Error("Paddle API key is not configured.");

  const res = await fetch(`${paddleApiBase()}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });

  const data = (await res.json().catch(() => ({}))) as T & {
    error?: { detail?: string; code?: string };
  };
  if (!res.ok) {
    const msg =
      (data as { error?: { detail?: string } }).error?.detail ||
      `Paddle API request failed (${res.status}).`;
    throw new Error(msg);
  }
  return data;
}

async function readPublicProPrices(): Promise<PublicProPrice[]> {
  if (!paddleApiKey()) return [];
  const entries: Array<{ id: string | undefined; interval: BillingInterval }> = [
    { id: process.env.PADDLE_PRICE_MONTHLY?.trim(), interval: "month" },
    { id: process.env.PADDLE_PRICE_YEARLY?.trim(), interval: "year" },
  ];

  const prices: PublicProPrice[] = [];
  for (const entry of entries) {
    if (!entry.id) continue;
    try {
      const res = await paddleFetch<{ data: PaddlePrice }>(`/prices/${encodeURIComponent(entry.id)}`);
      const price = res.data;
      const amount = Number(price.unit_price?.amount ?? "NaN");
      const currency = price.unit_price?.currency_code ?? "";
      if (!price.id || !Number.isFinite(amount) || !currency) continue;
      if (price.status && price.status !== "active") continue;
      const interval =
        price.billing_cycle?.interval === "year"
          ? "year"
          : price.billing_cycle?.interval === "month"
            ? "month"
            : entry.interval;
      prices.push({ id: price.id, interval, amount, currency, label: formatAmount(amount, currency) });
    } catch {
      // Misconfigured or missing Paddle price; omit it instead of breaking the page.
    }
  }
  return prices;
}

export const getPublicProPrices = unstable_cache(
  readPublicProPrices,
  ["paddle-pro-prices"],
  { revalidate: 300, tags: ["billing"] },
);

export function appUrl(path: string): string {
  const base = (process.env.APP_URL?.trim() || SITE_URL).replace(/\/$/, "");
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${base}${clean}`;
}

export function publicPaddleConfig() {
  return {
    clientToken: paddleClientToken(),
    environment: paddleEnv(),
  };
}
