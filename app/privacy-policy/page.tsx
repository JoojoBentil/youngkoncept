import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Young Koncept explaining how we collect, handle, and protect personal information submitted through www.youngkoncept.com.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal & Privacy"
        title="Privacy Policy"
        description="How Young Koncept collects, uses, and safeguards personal information when you visit our website or submit an enquiry."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <section className="section-padding bg-ivory">
        <div className="container-agency">
          <div className="mx-auto max-w-3xl space-y-10 border border-ivory-border bg-white p-8 shadow-card sm:p-12">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest">
                1. Who We Are
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                This website is operated by {SITE_CONFIG.name}, located in{" "}
                {SITE_CONFIG.location.full}. You can reach us regarding privacy
                matters at{" "}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-medium text-forest underline decoration-emerald-brand underline-offset-4"
                >
                  {SITE_CONFIG.email}
                </a>{" "}
                or by telephone on {SITE_CONFIG.phones[0].display}.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest">
                2. Information We Collect
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                We only collect personal information that you voluntarily
                provide when submitting a contact enquiry, requesting a
                quotation, emailing us, calling us, or messaging us via
                WhatsApp. This may include your full name, email address,
                telephone number, company name, preferred project dates, and
                project details.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest">
                3. How We Use Your Information
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-charcoal sm:text-base">
                <li>To respond to your enquiries and prepare requested quotations.</li>
                <li>To plan, manage, and deliver commissioned creative or printing services.</li>
                <li>To maintain accurate client communication records.</li>
              </ul>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                We do not sell, rent, or trade your personal details to third
                parties for marketing purposes.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest">
                4. Cookies &amp; Browser Storage
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                This website uses strictly necessary browser storage (such as
                remembering whether you have dismissed the privacy notice). We
                do not load third-party advertising trackers or invasive
                behavioural cookies.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest">
                5. Third-Party Services
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                If you choose to contact us via WhatsApp, Instagram, or TikTok,
                your interaction on those platforms is governed by their
                respective privacy policies.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest">
                6. Data Retention &amp; Your Rights
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                We retain enquiry and project records only for as long as
                reasonably necessary to fulfil your request or meet legal and
                accounting obligations. You may request access to, correction
                of, or deletion of your personal information at any time by
                emailing{" "}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-medium text-forest underline decoration-emerald-brand underline-offset-4"
                >
                  {SITE_CONFIG.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
