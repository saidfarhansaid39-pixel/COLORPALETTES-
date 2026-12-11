"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Interval = "month" | "year";

declare global {
  interface Window {
    Paddle?: {
      Environment?: { set: (env: "sandbox" | "production") => void };
      Initialize: (opts: { token: string; eventCallback?: (event: unknown) => void }) => void;
      Checkout: { open: (opts: { transactionId: string; settings?: Record<string, unknown> }) => void };
      __cpInitialized?: string;
    };
  }
}

let paddleScriptPromise: Promise<void> | null = null;

function loadPaddleScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.reject(new Error("No window"));
  if (window.Paddle) return Promise.resolve();
  if (paddleScriptPromise) return paddleScriptPromise;
  paddleScriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>("script[data-paddle-sdk]");
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Failed to load Paddle.js")), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
    script.async = true;
    script.dataset.paddleSdk = "true";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Paddle.js"));
    document.head.appendChild(script);
  });
  return paddleScriptPromise;
}

async function openPaddleCheckout(args: {
  transactionId: string;
  clientToken: string;
  environment: "sandbox" | "production";
}) {
  await loadPaddleScript();
  const Paddle = window.Paddle;
  if (!Paddle) throw new Error("Paddle.js did not load.");

  // Initialize once per token.
  if (Paddle.__cpInitialized !== args.clientToken) {
    if (args.environment === "sandbox") {
      Paddle.Environment?.set("sandbox");
    }
    Paddle.Initialize({ token: args.clientToken });
    Paddle.__cpInitialized = args.clientToken;
  }

  Paddle.Checkout.open({
    transactionId: args.transactionId,
    settings: {
      displayMode: "overlay",
      theme: "light",
      successUrl: `${window.location.origin}/profile?checkout=success`,
    },
  });
}

export function CheckoutButton({
  interval,
  label,
  className,
  disabled,
}: {
  interval: Interval;
  label: string;
  className?: string;
  disabled?: boolean;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function start() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/paddle/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ interval }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        url?: string;
        transactionId?: string;
        clientToken?: string;
        environment?: "sandbox" | "production";
        error?: string;
        login?: string;
      };

      if (res.status === 401 && data.login) {
        router.push(data.login);
        return;
      }
      if (!res.ok) {
        setError(data.error ?? "Could not start checkout.");
        return;
      }
      if (data.url) {
        window.location.href = data.url;
        return;
      }
      if (data.transactionId && data.clientToken && data.environment) {
        await openPaddleCheckout({
          transactionId: data.transactionId,
          clientToken: data.clientToken,
          environment: data.environment,
        });
        return;
      }
      setError(data.error ?? "Could not start checkout.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not start checkout. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={start}
        disabled={disabled || loading}
        className={className ?? "go-pro-btn w-full"}
      >
        {loading ? "Opening checkout..." : label}
      </button>
      {error ? (
        <p role="alert" className="mt-2 text-[13px] leading-snug text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function BillingPortalButton({
  className,
  label = "Manage billing",
}: {
  className?: string;
  label?: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function openPortal() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/paddle/portal", { method: "POST" });
      const data = (await res.json().catch(() => ({}))) as {
        url?: string;
        error?: string;
        login?: string;
      };
      if (res.status === 401 && data.login) {
        router.push(data.login);
        return;
      }
      if (!res.ok || !data.url) {
        setError(data.error ?? "Could not open billing portal.");
        return;
      }
      window.location.href = data.url;
    } catch {
      setError("Could not open billing portal. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={openPortal}
        disabled={loading}
        className={className ?? "btn btn-secondary btn-sm"}
      >
        {loading ? "Opening..." : label}
      </button>
      {error ? (
        <p role="alert" className="mt-2 text-[13px] leading-snug text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}
