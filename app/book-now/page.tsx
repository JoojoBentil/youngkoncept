import type { Metadata } from "next";
import { Suspense } from "react";
import BookingWizard from "@/components/BookingWizard";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Book Now — Project Enquiry",
  description:
    "Submit a photography, videography, or graphic design booking enquiry with Young Koncept in London. Reviewed personally by our creative studio team.",
  alternates: { canonical: "/book-now" },
};

const WORKFLOW_STAGES = [
  { step: "01", title: "Enquiry", detail: "Submit your project brief" },
  { step: "02", title: "Admin Review", detail: "Availability & scope check" },
  { step: "03", title: "Consultation", detail: "Align on creative vision" },
  { step: "04", title: "Quotation Sent", detail: "Clear written proposal" },
  { step: "05", title: "Client Approval", detail: "Review & approve scope" },
  { step: "06", title: "Confirmation", detail: "Booking date locked in" },
];

export default function BookNowPage() {
  return (
    <>
      <PageHero
        eyebrow="Book a Project · Young Koncept London"
        title="Let's Create Something Exceptional."
        description="Tell us about your project, and our team will work with you to bring your vision to life."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Book Now" }]}
      />

      {/* How Booking Works Strip */}
      <section className="border-b border-ivory-border bg-white py-8">
        <div className="container-agency">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {WORKFLOW_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="flex items-start gap-3 border-l-2 border-emerald-brand/50 pl-3.5"
              >
                <span className="font-serif text-sm font-semibold text-emerald-dark">
                  {stage.step}
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-forest">
                    {stage.title}
                  </p>
                  <p className="mt-0.5 text-xs text-charcoal-muted">
                    {stage.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Multi-Step Booking Form */}
      <section className="section-padding bg-ivory">
        <div className="container-agency">
          <Suspense
            fallback={
              <div className="rounded-xl border border-ivory-border bg-white p-10 text-sm text-charcoal-muted shadow-card">
                Loading booking enquiry form...
              </div>
            }
          >
            <BookingWizard />
          </Suspense>
        </div>
      </section>
    </>
  );
}
