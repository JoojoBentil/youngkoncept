import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckIcon } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import QuoteForm from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Request a tailored quotation from Young Koncept for photography, videography, or graphic design in Accra, Ghana.",
  alternates: { canonical: "/quote" },
};

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Request a Quotation"
        title="Tell Us About Your Project"
        description="Provide your brief, preferred dates, and required services. Our team will review your requirements and prepare a clear, itemised proposal."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Request a Quote" },
        ]}
      />

      <section className="section-padding bg-ivory">
        <div className="container-agency">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="border border-ivory-border bg-white p-7 shadow-card sm:p-10 lg:col-span-8">
              <p className="eyebrow">Project Brief</p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-forest sm:text-3xl">
                Quotation Request Form
              </h2>
              <p className="mt-2 text-sm text-charcoal-muted">
                The more detail you share, the more accurately we can tailor
                your quotation.
              </p>

              <div className="mt-8">
                <Suspense
                  fallback={
                    <p className="text-sm text-charcoal-muted">
                      Loading quotation form...
                    </p>
                  }
                >
                  <QuoteForm />
                </Suspense>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="border border-ivory-border bg-white p-7 shadow-card">
                <p className="eyebrow">What Happens Next</p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-forest">
                  Clear, Transparent Proposals
                </h2>
                <ul className="mt-5 space-y-4 text-sm text-charcoal">
                  <li className="flex items-start gap-2.5">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-dark" />
                    <span>
                      We review your scope, creative direction, and preferred
                      shoot or delivery dates carefully.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-dark" />
                    <span>
                      Where needed, we arrange a brief consultation to confirm
                      creative direction.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-dark" />
                    <span>
                      You receive a clear written quotation with no obligation.
                    </span>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
