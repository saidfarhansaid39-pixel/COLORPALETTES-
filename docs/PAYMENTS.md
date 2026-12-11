# Payments / subscriptions (Paddle)

This project uses **Paddle Billing** (checkout + customer portal + webhooks) to keep a local `User` plan in sync.

The code is implemented, but **payments are not active until you configure Paddle**. When Paddle is not configured, the pricing page shows setup/waitlist state and checkout APIs return a clear "not configured" error.

## What was added

- Database fields on `User` (Prisma/SQLite): `plan`, `billingCustomerId`, `billingSubscriptionId`, `subscriptionStatus`, `billingInterval`, `currentPeriodEnd`, `cancelAtPeriodEnd`
- Paddle server helper: `src/lib/paddle.ts`
- Checkout API: `POST /api/paddle/checkout` (`{ interval: "month" | "year" }`) -> creates a Paddle transaction and returns `transactionId` for Paddle.js overlay checkout
- Billing portal API: `POST /api/paddle/portal` -> creates a Paddle customer portal session
- Webhook: `POST /api/paddle/webhook` (verifies `Paddle-Signature`)
- Pricing page reads real Paddle prices (no hardcoded amount) when configured: `src/app/pricing/page.tsx`
- Profile billing section + Pro badge: `src/app/profile/page.tsx`, `src/app/user/[username]/page.tsx`

## Required environment variables

Add these to your environment (locally in `.env`, in production in your host's env settings). **Do not commit real secrets.**

```env
# Already used by the app
APP_URL="https://colorpalettes.site"

# Paddle Billing (server)
PADDLE_API_KEY="pdl_..."
PADDLE_WEBHOOK_SECRET="pdl_ntfset_..."   # from Paddle notification destination
PADDLE_ENV="sandbox"                      # sandbox | production

# Paddle client-side token (used by Paddle.js checkout overlay)
NEXT_PUBLIC_PADDLE_CLIENT_TOKEN="test_..."  # or live_...
NEXT_PUBLIC_PADDLE_ENV="sandbox"            # sandbox | production

# Paddle Price IDs (recurring prices you create in Paddle)
PADDLE_PRICE_MONTHLY="pri_..."
PADDLE_PRICE_YEARLY="pri_..."             # optional but recommended
```

Notes:
- `PADDLE_PRICE_MONTHLY` / `PADDLE_PRICE_YEARLY` must be **recurring** Paddle prices.
- The pricing page displays the actual amount/currency from Paddle for those price IDs.
- If keys/price IDs are missing, the site stays in safe "not configured" mode.
- Use sandbox keys/tokens/price IDs together; use live keys/tokens/price IDs together.

## Paddle setup (sandbox first)

1. Create a Paddle account and use the **Sandbox** environment.
2. Create a Product (e.g. "Color Palettes Pro").
3. Add recurring prices (monthly and/or yearly). Copy the Price IDs (`pri_...`).
4. Create a client-side token (for Paddle.js) and copy it (`test_...`).
5. Create an API key and copy it (`pdl_...`).
6. Create a Notification destination (webhook) pointing to your app URL and copy the webhook secret.
7. Set env vars and restart the dev server.
8. Run DB sync (safe to re-run):

   ```powershell
   npx prisma db push
   npx prisma generate
   ```

## Local webhook testing

Expose localhost with a tunnel (or use your preferred Paddle local webhook workflow) and point the Paddle notification destination to:

`https://<your-tunnel>/api/paddle/webhook`

Make sure the destination subscribes to at least:
- `subscription.created`
- `subscription.activated`
- `subscription.updated`
- `subscription.canceled`
- `transaction.completed`

## Production

1. Switch to Paddle **Live** environment and create live product/prices/tokens/keys.
2. Set live env vars in production (`PADDLE_ENV=production`, `NEXT_PUBLIC_PADDLE_ENV=production`).
3. Set the live webhook destination to `https://colorpalettes.site/api/paddle/webhook`.
4. Confirm Paddle checkout/customer portal settings (domain approval, tax, business details) in Paddle dashboard.

## How it works

- User clicks **Get Pro** -> `POST /api/paddle/checkout` creates a Paddle transaction and returns a `transactionId`.
- Client opens Paddle.js overlay checkout with that transaction.
- Paddle sends webhooks -> `POST /api/paddle/webhook` verifies signature and updates local `User` billing fields.
- Profile shows plan status and a **Manage billing** button (Paddle customer portal session).
- Active Pro = `plan === "pro"` and subscription status is `active` or `trialing`.

## Before going live (important)

- Set real prices in Paddle (the code intentionally does not hardcode prices).
- Confirm Terms/Privacy/refund wording fits your business and jurisdiction.
- Confirm Paddle tax/checkout settings for your business.
- Test the full flow in sandbox: subscribe, webhook updates profile, portal cancel/resume/update payment method, failed payment/past due.
- Do not enable live keys until the live webhook destination is configured.
