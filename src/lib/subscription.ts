import "server-only";

export type Plan = "free" | "pro";

export type BillingUser = {
  id: number;
  email: string;
  username: string;
  plan: string;
  billingCustomerId: string | null;
  billingSubscriptionId: string | null;
  subscriptionStatus: string | null;
  billingInterval: string | null;
  currentPeriodEnd: Date | null;
  cancelAtPeriodEnd: boolean;
};

export function isActiveProStatus(status: string | null | undefined): boolean {
  return status === "active" || status === "trialing";
}

export function isProUser(user: Pick<BillingUser, "plan" | "subscriptionStatus"> | null | undefined): boolean {
  if (!user) return false;
  return user.plan === "pro" && isActiveProStatus(user.subscriptionStatus);
}

export function planLabel(user: Pick<BillingUser, "plan" | "subscriptionStatus" | "cancelAtPeriodEnd"> | null | undefined): string {
  if (!user) return "Free";
  if (isProUser(user)) return user.cancelAtPeriodEnd ? "Pro (canceling)" : "Pro";
  if (user.subscriptionStatus === "past_due") return "Pro (payment due)";
  if (user.subscriptionStatus === "paused") return "Pro (paused)";
  return "Free";
}
