import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { createHmac, timingSafeEqual } from "crypto";
import { prisma } from "@/lib/prisma";
import { intervalForPriceId, paddleWebhookSecret } from "@/lib/paddle";
import { isActiveProStatus } from "@/lib/subscription";

type PaddleEvent = {
  event_type?: string;
  data?: Record<string, unknown>;
};

function asString(value: unknown): string | null {
  return typeof value === "string" && value.length > 0 ? value : null;
}


function asDate(value: unknown): Date | null {
  const s = asString(value);
  if (!s) return null;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d;
}

function verifyPaddleSignature(rawBody: string, header: string | null, secret: string): boolean {
  if (!header) return false;
  const parts = header.split(";");
  let ts: string | null = null;
  const hashes: string[] = [];
  for (const part of parts) {
    const [k, v] = part.split("=");
    if (k === "ts" && v) ts = v;
    if (k === "h1" && v) hashes.push(v);
  }
  if (!ts || hashes.length === 0) return false;

  const tsInt = Number(ts);
  if (!Number.isFinite(tsInt)) return false;
  const now = Math.floor(Date.now() / 1000);
  if (Math.abs(now - tsInt) > 5 * 60) return false; // 5 minute tolerance

  const signedPayload = `${ts}:${rawBody}`;
  const computed = createHmac("sha256", secret).update(signedPayload, "utf8").digest("hex");
  const computedBuf = Buffer.from(computed, "hex");
  for (const h1 of hashes) {
    try {
      const sigBuf = Buffer.from(h1, "hex");
      if (sigBuf.length === computedBuf.length && timingSafeEqual(sigBuf, computedBuf)) {
        return true;
      }
    } catch {
      // ignore malformed signature
    }
  }
  return false;
}

async function findUserId(customerId: string | null, customData: unknown): Promise<number | null> {
  const data = (customData && typeof customData === "object" ? (customData as Record<string, unknown>) : null);
  const raw = data ? asString(data.userId) : null;
  if (raw && /^\d+$/.test(raw)) return Number(raw);
  if (customerId) {
    const user = await prisma.user.findFirst({
      where: { billingCustomerId: customerId },
      select: { id: true },
    });
    if (user) return user.id;
  }
  return null;
}

function extractPriceId(data: Record<string, unknown>): string | null {
  const items = Array.isArray(data.items) ? data.items : [];
  const first = items[0];
  if (!first || typeof first !== "object") return null;
  const item = first as Record<string, unknown>;
  const price = item.price;
  if (price && typeof price === "object") {
    const id = asString((price as Record<string, unknown>).id);
    if (id) return id;
  }
  return asString(item.price_id);
}

async function syncSubscription(data: Record<string, unknown>) {
  const customerId = asString(data.customer_id);
  const subscriptionId = asString(data.id);
  const status = asString(data.status);
  const customData = data.custom_data;
  const userId = await findUserId(customerId, customData);
  if (!userId) return;

  const scheduledChange = data.scheduled_change;
  const cancelAtPeriodEnd =
    !!scheduledChange &&
    typeof scheduledChange === "object" &&
    asString((scheduledChange as Record<string, unknown>).action) === "cancel";

  const priceId = extractPriceId(data);
  const interval =
    (customData && typeof customData === "object" ? asString((customData as Record<string, unknown>).interval) : null) ??
    intervalForPriceId(priceId);

  const periodEnd =
    asDate((data.current_billing_period as Record<string, unknown> | null | undefined)?.ends_at) ??
    asDate(data.next_billed_at) ??
    null;

  const active = isActiveProStatus(status);

  await prisma.user.update({
    where: { id: userId },
    data: {
      billingCustomerId: customerId ?? undefined,
      billingSubscriptionId: subscriptionId ?? undefined,
      subscriptionStatus: status ?? undefined,
      billingInterval: interval === "month" || interval === "year" ? interval : undefined,
      currentPeriodEnd: periodEnd,
      cancelAtPeriodEnd,
      plan: active ? "pro" : "free",
    },
  });

  revalidateTag("billing", "max");
}

async function syncTransaction(data: Record<string, unknown>) {
  const customerId = asString(data.customer_id);
  const subscriptionId = asString(data.subscription_id);
  const customData = data.custom_data;
  const userId = await findUserId(customerId, customData);
  if (!userId) return;

  await prisma.user.update({
    where: { id: userId },
    data: {
      billingCustomerId: customerId ?? undefined,
      billingSubscriptionId: subscriptionId ?? undefined,
    },
  });

  // If we only got a transaction event, don't guess plan state without subscription status.
  if (subscriptionId) {
    // Subscription events will/should arrive; nothing else to do here.
  }
  revalidateTag("billing", "max");
}

export async function POST(request: NextRequest) {
  const secret = paddleWebhookSecret();
  if (!secret) {
    return NextResponse.json({ error: "Paddle webhook is not configured." }, { status: 503 });
  }

  const rawBody = await request.text();
  const signature = request.headers.get("paddle-signature");
  if (!verifyPaddleSignature(rawBody, signature, secret)) {
    return NextResponse.json({ error: "Webhook signature verification failed." }, { status: 400 });
  }

  let event: PaddleEvent;
  try {
    event = JSON.parse(rawBody) as PaddleEvent;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const type = event.event_type ?? "";
  const data = (event.data && typeof event.data === "object" ? event.data : {}) as Record<string, unknown>;

  try {
    if (type.startsWith("subscription.")) {
      await syncSubscription(data);
    } else if (type === "transaction.completed" || type === "transaction.paid" || type === "transaction.updated") {
      await syncTransaction(data);
    }
    // ignore other events
  } catch (err) {
    console.error("[paddle-webhook]", type, err);
    return NextResponse.json({ error: "Webhook handler failed." }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
