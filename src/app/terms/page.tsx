import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: `Terms of Use`,
  description: `Terms of use for ${SITE_NAME}.`,
  alternates: { canonical: `${SITE_URL}/terms` },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="Legal"
        title="Terms of Use"
        description={`The rules for using ${SITE_NAME}, in plain language.`}
      />
      <div className="prose-body max-w-3xl">
        <section>
          <h2 className="mb-2 text-xl font-bold tracking-tight text-[var(--foreground)]">
            1. Use of the service
          </h2>
          <p>
            By using {SITE_NAME} you agree to these terms. The service is
            provided for personal and commercial design inspiration. Palettes
            you publish must be your own work and must not infringe any
            third-party rights.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-bold tracking-tight text-[var(--foreground)]">
            2. Accounts
          </h2>
          <p>
            You are responsible for the activity under your account and for
            keeping your login details secure. You may not create accounts to
            manipulate popularity metrics, or publish spam, abusive or
            offensive content.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-bold tracking-tight text-[var(--foreground)]">
            3. Content
          </h2>
          <p>
            By publishing a palette you grant {SITE_NAME} a worldwide,
            non-exclusive license to host, display and distribute it through
            the service. Hex color values are not copyrightable; the
            presentation and curation on this site are protected.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-bold tracking-tight text-[var(--foreground)]">
            4. Pro subscriptions &amp; payments
          </h2>
          <p>
            Pro is an optional paid plan when enabled. Payments are processed by
            Paddle. Prices, billing interval, taxes (if applicable), and renewal
            terms are shown at checkout before you pay. Subscriptions renew
            automatically until canceled. You can manage or cancel a subscription
            from your profile billing area. Refund requests are handled according
            to the checkout terms and applicable law — contact us and include the
            account email used for purchase.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-bold tracking-tight text-[var(--foreground)]">
            5. Acceptable use
          </h2>
          <p>
            You must not attempt to disrupt the service, scrape it
            aggressively, or use it in violation of applicable law.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-bold tracking-tight text-[var(--foreground)]">
            6. Disclaimer &amp; liability
          </h2>
          <p>
            The service is provided &quot;as is&quot; without warranties of any
            kind. To the maximum extent permitted by law, {SITE_NAME} shall not
            be liable for any damages arising from your use of the service.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-bold tracking-tight text-[var(--foreground)]">
            7. Changes
          </h2>
          <p>
            We may update these terms from time to time. Continued use of the
            service after changes constitutes acceptance of the revised terms.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-bold tracking-tight text-[var(--foreground)]">
            8. Contact
          </h2>
          <p>
            Questions about these terms:{" "}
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
