import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing use of the Young Koncept website and general engagement of our creative and printing services.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal Terms"
        title="Terms & Conditions"
        description="General terms governing the use of www.youngkoncept.com and enquiries for Young Koncept's creative and printing services."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />

      <section className="section-padding bg-ivory">
        <div className="container-agency">
          <div className="mx-auto max-w-3xl space-y-10 border border-ivory-border bg-white p-8 shadow-card sm:p-12">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest">
                1. Website Use
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                By accessing and using {SITE_CONFIG.displayDomain}, you agree to
                use this website lawfully and respectfully. You must not attempt
                to disrupt, compromise, or misuse any forms, routes, or content
                hosted on this site.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest">
                2. Quotations &amp; Bookings
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                Submitting a contact or quotation enquiry does not constitute a
                binding contract or confirmed booking. All commissions,
                deliverables, print specifications, timelines, and fees are
                confirmed separately in writing following consultation and
                proposal approval.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest">
                3. Intellectual Property
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                All branding, copy, photography, video, design assets, and
                layouts published on this website remain the intellectual
                property of {SITE_CONFIG.name} or their respective rights
                holders and may not be reproduced or redistributed without prior
                written permission.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest">
                4. External Links
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                This website contains links to external channels (including
                WhatsApp, Instagram, and TikTok). {SITE_CONFIG.name} is not
                responsible for the availability, security, or content of
                external third-party websites.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest">
                5. Contact
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                Questions regarding these terms may be directed to{" "}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-medium text-forest underline decoration-emerald-brand underline-offset-4"
                >
                  {SITE_CONFIG.email}
                </a>{" "}
                or our studio in {SITE_CONFIG.location.full}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
