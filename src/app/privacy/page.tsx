import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: `Privacy Policy`,
  description: `How ${SITE_NAME} collects, uses and protects your data.`,
  alternates: { canonical: `${SITE_URL}/privacy` },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="Privacy"
        title="Privacy Policy"
        description={`How ${SITE_NAME} collects, uses and protects your data.`}
      />
      <div className="prose-body max-w-3xl">
        <section>
          <h2 className="mb-2 text-xl font-bold tracking-tight text-[var(--foreground)]">
            1. Data we collect
          </h2>
          <p>
            When you create an account we store your email address, username
            and, if you sign in with Google, your profile picture. We do not
            store passwords — sign-in is handled via secure session cookies.
          </p>
          <p>
            When you like, view or save a palette we store that activity so the
            service can remember it and show trending content. Anonymous
            visitor sessions are tracked with a session identifier stored in
            your browser.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-bold tracking-tight text-[var(--foreground)]">
            2. How we use data
          </h2>
          <p>
            We use your data to operate the service: show your profile,
            palettes and collections, personalize likes and recommendations,
            compute popularity and trending rankings, and manage Pro subscriptions
            when you purchase one. We do not sell your personal data to third parties.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-bold tracking-tight text-[var(--foreground)]">
            3. Payments
          </h2>
          <p>
            If you buy Pro, payments are processed by Paddle. We store billing
            identifiers needed to link your account to your subscription (such as
            Paddle customer/subscription IDs, plan status, and billing period).
            We do not store full card numbers. Paddle&apos;s processing is governed
            by Paddle&apos;s privacy policy and terms.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-bold tracking-tight text-[var(--foreground)]">
            4. Cookies &amp; storage
          </h2>
          <p>
            We use essential cookies and local storage for sessions, theme
            preference and anonymous likes. If you sign in with Google, Google
            sets its own cookies governed by Google&apos;s privacy policy.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-bold tracking-tight text-[var(--foreground)]">
            5. Your choices
          </h2>
          <p>
            You can request deletion of your account and associated data at any
            time by contacting us. You can stop using the service and clear
            your browser data to remove anonymous identifiers.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-bold tracking-tight text-[var(--foreground)]">
            6. Data retention &amp; security
          </h2>
          <p>
            Data is retained while your account is active. We take reasonable
            technical measures to protect stored data, but no method of
            transmission or storage is completely secure.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-bold tracking-tight text-[var(--foreground)]">
            7. Contact
          </h2>
          <p>
            Privacy questions:{" "}
            <a href="mailto:hello@colorpalettes.site" className="text-[var(--foreground)] underline">
              hello@colorpalettes.site
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
