import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, StarIcon } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import { TESTIMONIALS } from "@/lib/testimonials";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read verified client feedback on Young Koncept's photography, creative direction, and service delivery in Accra, Ghana.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Client Testimonials"
        title="Experiences Shared by Our Clients"
        description="We measure our success by the trust our clients place in us and the quality of every finished photograph, film, brand system, and printed piece."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Testimonials" }]}
      />

      <section className="section-padding bg-ivory">
        <div className="container-agency">
          <div className="grid gap-8 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between border border-ivory-border bg-white p-8 shadow-card"
              >
                <div>
                  <div
                    className="flex gap-1 text-leaf"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <StarIcon key={idx} className="h-4 w-4" />
                    ))}
                  </div>
                  <blockquote className="mt-6 text-base leading-relaxed text-charcoal">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-8 flex items-center gap-4 border-t border-ivory-border pt-6">
                  <div
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest font-serif text-sm font-semibold text-leaf"
                  >
                    {item.initials}
                  </div>
                  <div>
                    <div className="font-serif text-lg font-semibold text-forest">
                      {item.name}
                    </div>
                    <div className="text-xs text-charcoal-muted">
                      {item.role} · {item.service}
                    </div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-14 border border-ivory-border bg-white p-8 text-center sm:p-10">
            <p className="eyebrow">Work With Us</p>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-forest sm:text-3xl">
              Experience the Young Koncept Standard on Your Next Project
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-charcoal-muted sm:text-base">
              Whether you are commissioning editorial photography, event
              videography, or graphic design, our team is ready to help.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link href="/quote" className="btn-primary">
                Request a Quotation
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="btn-outline">
                Contact Our Studio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
