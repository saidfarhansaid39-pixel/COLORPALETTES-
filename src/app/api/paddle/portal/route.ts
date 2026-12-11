import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { paddleConfigured, paddleFetch } from "@/lib/paddle";

export async function POST() {
  if (!paddleConfigured()) {
    return NextResponse.json({ error: "Payments are not configured yet." }, { status: 503 });
  }

  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Please sign in.", login: "/login?next=/profile" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { billingCustomerId: true, billingSubscriptionId: true },
  });

  if (!user?.billingCustomerId) {
    return NextResponse.json(
      { error: "No billing account found for this user." },
      { status: 400 },
    );
  }

  try {
    const portal = await paddleFetch<{ data: { urls?: { general?: { overview?: string } } } }>(
      `/customers/${encodeURIComponent(user.billingCustomerId)}/portal-sessions`,
      {
        method: "POST",
        body: JSON.stringify(
          user.billingSubscriptionId ? { subscription_ids: [user.billingSubscriptionId] } : {},
        ),
      },
    );
    const url = portal.data?.urls?.general?.overview;
    if (!url) {
      return NextResponse.json({ error: "Paddle did not return a portal URL." }, { status: 502 });
    }
    return NextResponse.json({ url });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not open billing portal.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
