import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import MediaFrame from "@/components/MediaFrame";
import PageHero from "@/components/PageHero";
import { SITE_MEDIA } from "@/lib/media";
import { PROCESS_STEPS } from "@/lib/process";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "Discover Young Koncept's structured 7-stage creative and print delivery workflow — from initial enquiry and consultation to quality review and final handover.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Process"
        title="From First Enquiry to Polished Final Delivery"
        description="Every commission — whether a studio portrait session, a cinematic event film, or a graphic design brief — follows a clear, accountable seven-stage workflow."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Process" }]}
      />

      <section className="section-padding bg-ivory">
        <div className="container-agency">
          <MediaFrame
            asset={SITE_MEDIA.processBanner}
            aspectClass="aspect-[21/9]"
            priority
            sizes="100vw"
            tone="dark"
            className="mb-14 shadow-editorial"
          />

          <ol className="space-y-6">
            {PROCESS_STEPS.map((step) => (
              <li
                key={step.number}
                className="grid gap-6 border border-ivory-border bg-white p-6 shadow-card sm:p-8 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-2">
                  <span className="inline-flex h-12 w-12 items-center justify-center border border-emerald-brand/60 bg-ivory font-serif text-lg font-semibold text-forest">
                    {step.number}
                  </span>
                </div>

                <div className="lg:col-span-7">
                  <h2 className="font-serif text-2xl font-semibold text-forest">
                    {step.title}
                  </h2>
                  <p className="mt-2 text-base font-medium text-charcoal">
                    {step.summary}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                    {step.details}
                  </p>
                </div>

                <div className="border-t border-ivory-border pt-4 lg:col-span-3 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                  <p className="text-[11px] font-semibold uppercase tracking-editorial text-emerald-dark">
                    Stage Outcome
                  </p>
                  <p className="mt-2 text-sm font-medium text-forest">
                    {step.deliverable}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-forest py-20 text-white">
        <div className="container-agency flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="eyebrow-dark">Stage 01 Starts Here</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl">
              Ready to Begin Your Initial Enquiry?
            </h2>
            <p className="mt-3 text-base text-white/75">
              Share your requirements through our quotation form or contact our
              London studio directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/quote" className="btn-accent">
              Request a Quotation
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="btn-outline-light">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
