import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "@/components/Icons";
import MediaFrame from "@/components/MediaFrame";
import PageHero from "@/components/PageHero";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Young Koncept's creative services in London: Photography, Videography, and Graphic Design.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Focused Photography, Videography & Graphic Design"
        description="Every discipline at Young Koncept is crafted to work harmoniously — capturing original imagery and film while shaping cohesive visual design."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        ctaLabel="Request a Tailored Quotation"
        ctaHref="/quote"
      />

      <section className="section-padding bg-ivory">
        <div className="container-agency space-y-10">
          {SERVICES.map((service, idx) => (
            <article
              key={service.slug}
              className="grid items-center gap-8 border border-ivory-border bg-white p-6 shadow-card sm:p-8 lg:grid-cols-12 lg:gap-12"
            >
              <div
                className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <Link href={`/services/${service.slug}`} className="block">
                  <MediaFrame
                    asset={service.media}
                    aspectClass="aspect-[7/5]"
                    tone="dark"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </Link>
              </div>

              <div
                className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:order-1" : ""}`}
              >
                <p className="eyebrow">
                  0{idx + 1} · {service.discipline}
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-forest sm:text-3xl">
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-emerald-dark"
                  >
                    {service.title}
                  </Link>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-charcoal">
                  {service.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                  {service.summary}
                </p>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-charcoal"
                    >
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-dark" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/book-now?service=${encodeURIComponent(service.slug)}`}
                    className="btn-primary px-5 py-3 text-sm"
                  >
                    Book {service.shortTitle}
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/services/${service.slug}`}
                    className="btn-outline px-5 py-3 text-sm"
                  >
                    Explore {service.shortTitle}
                  </Link>
                  <Link
                    href={`/quote?service=${encodeURIComponent(service.title)}`}
                    className="text-sm font-semibold text-forest underline decoration-emerald-brand underline-offset-4 hover:text-emerald-dark"
                  >
                    Request a Quote
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Custom Package CTA */}
      <section className="bg-forest py-20 text-white">
        <div className="container-agency text-center">
          <p className="eyebrow-dark">Bespoke Engagements</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl">
            Need a Combined Photography, Video &amp; Design Package?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/75">
            Combine our creative disciplines into a single coordinated brief
            tailored to your event, brand launch, or personal milestone.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/book-now" className="btn-accent">
              Book a Project
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link href="/quote" className="btn-outline-light">
              Request a Custom Quotation
            </Link>
            <Link href="/contact" className="btn-outline-light">
              Speak With Our Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
