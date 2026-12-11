import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { appUrl, paddleConfigured, paddleFetch, paddleClientToken, priceIdForInterval, publicPaddleConfig } from "@/lib/paddle";
import { isActiveProStatus } from "@/lib/subscription";

type PaddleTransaction = {
  id: string;
  checkout?: { url?: string | null } | null;
};

export async function POST(request: NextRequest) {
  if (!paddleConfigured()) {
    return NextResponse.json(
      { error: "Payments are not configured yet. Add Paddle keys and price IDs to enable checkout." },
      { status: 503 },
    );
  }

  const session = await getSession();
  if (!session) {
    return NextResponse.json(
      { error: "Please sign in to continue.", login: "/login?next=/pricing" },
      { status: 401 },
    );
  }

  const body = (await request.json().catch(() => ({}))) as { interval?: string };
  const interval = body.interval === "year" ? "year" : "month";
  const priceId = priceIdForInterval(interval);
  if (!priceId) {
    return NextResponse.json(
      { error: `No Paddle ${interval}ly price is configured.` },
      { status: 503 },
    );
  }

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: {
      id: true,
      email: true,
      username: true,
      plan: true,
      subscriptionStatus: true,
      billingCustomerId: true,
      billingSubscriptionId: true,
    },
  });
  if (!user) {
    return NextResponse.json({ error: "Account not found." }, { status: 404 });
  }

  // Already active? Send them to billing management.
  if (user.billingCustomerId && isActiveProStatus(user.subscriptionStatus)) {
    const portal = await paddleFetch<{ data: { urls?: { general?: { overview?: string } } } }>(
      `/customers/${encodeURIComponent(user.billingCustomerId)}/portal-sessions`,
      {
        method: "POST",
        body: JSON.stringify({}),
      },
    );
    const url = portal.data?.urls?.general?.overview;
    if (url) return NextResponse.json({ url });
  }

  try {
    const tx = await paddleFetch<{ data: PaddleTransaction }>(`/transactions`, {
      method: "POST",
      body: JSON.stringify({
        items: [{ price_id: priceId, quantity: 1 }],
        collection_mode: "automatic",
        customer_id: user.billingCustomerId ?? undefined,
        custom_data: {
          userId: String(user.id),
          username: user.username,
          email: user.email,
          interval,
        },
        checkout: {
          url: appUrl("/profile?checkout=success"),
        },
      }),
    });

    const transactionId = tx.data?.id;
    if (!transactionId) {
      return NextResponse.json({ error: "Paddle did not return a transaction ID." }, { status: 502 });
    }

    const config = publicPaddleConfig();
    return NextResponse.json({
      transactionId,
      clientToken: config.clientToken ?? paddleClientToken(),
      environment: config.environment,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not start checkout.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
