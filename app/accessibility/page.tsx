import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "Accessibility Statement for Young Koncept detailing our commitment to accessible, inclusive web design aligned with WCAG 2.2 AA principles.",
  alternates: { canonical: "/accessibility" },
};

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Inclusive Design"
        title="Accessibility Statement"
        description="Young Koncept is committed to ensuring our website is accessible, clear, and usable for all visitors regardless of technology or ability."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Accessibility Statement" },
        ]}
      />

      <section className="section-padding bg-ivory">
        <div className="container-agency">
          <div className="mx-auto max-w-3xl space-y-10 border border-ivory-border bg-white p-8 shadow-card sm:p-12">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest">
                Our Commitment
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                This website has been developed with reference to the Web
                Content Accessibility Guidelines (WCAG) 2.2 Level AA principles.
                We strive to make our content perceivable, operable,
                understandable, and robust across modern browsers and assistive
                technologies.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest">
                Measures Implemented
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-charcoal sm:text-base">
                <li>Semantic HTML landmarks, clear heading hierarchies, and skip-to-content navigation.</li>
                <li>Full keyboard navigability with visible focus indicators on interactive controls.</li>
                <li>Carefully selected colour pairings designed for strong readability and contrast.</li>
                <li>Accessible form labels, explicit error messages, and screen-reader status regions.</li>
                <li>Descriptive alternative text for imagery and support for reduced-motion preferences.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest">
                Ongoing Improvement &amp; Feedback
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                Accessibility is an ongoing process, particularly as new
                photography, video, and portfolio media are added. If you
                encounter any barrier while using {SITE_CONFIG.displayDomain} or
                require information in an alternative format, please contact us:
              </p>
              <ul className="mt-4 space-y-1.5 text-sm text-charcoal">
                <li>
                  Email:{" "}
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="font-medium text-forest underline decoration-emerald-brand underline-offset-4"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </li>
                <li>Telephone: {SITE_CONFIG.phones[0].display} / {SITE_CONFIG.phones[1].display}</li>
                <li>Location: {SITE_CONFIG.location.full}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
