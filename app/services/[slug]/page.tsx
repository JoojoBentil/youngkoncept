import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRightIcon, CheckIcon } from "@/components/Icons";
import MediaFrame from "@/components/MediaFrame";
import PageHero from "@/components/PageHero";
import { GALLERY_PHOTOS } from "@/lib/gallery-photos";
import { getServiceBySlug, SERVICES } from "@/lib/services";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.title,
    description: `${service.title} by Young Koncept in London. ${service.summary}`,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedPhotos = GALLERY_PHOTOS.filter(
    (photo) => photo.category === service.galleryFilter
  ).slice(0, 6);

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero
        eyebrow={service.discipline}
        title={service.title}
        description={service.tagline}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        ctaLabel={`Book ${service.shortTitle}`}
        ctaHref={`/book-now?service=${encodeURIComponent(service.slug)}`}
      />

      {/* Overview & Visual */}
      <section className="section-padding bg-ivory">
        <div className="container-agency">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <MediaFrame
                asset={service.media}
                aspectClass="aspect-[7/5]"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                tone="dark"
                className="shadow-editorial"
              />
            </div>

            <div className="lg:col-span-6">
              <p className="eyebrow">Service Overview</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-forest sm:text-4xl">
                Crafted for Quality, Consistency &amp; Impact
              </h2>
              <div aria-hidden="true" className="mt-5 h-px w-16 bg-leaf" />

              <div className="mt-6 space-y-4 text-base leading-relaxed text-charcoal">
                {service.description.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 border-t border-ivory-border pt-6">
                <h3 className="font-serif text-xl font-semibold text-forest">
                  Key Deliverables
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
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
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-white">
        <div className="container-agency">
          <div className="max-w-2xl">
            <p className="eyebrow">Key Advantages</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-forest sm:text-4xl">
              Why Commission Young Koncept for {service.title}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {service.benefits.map((benefit, idx) => (
              <div
                key={benefit.title}
                className="border border-ivory-border bg-ivory/50 p-7"
              >
                <span className="font-serif text-sm font-semibold text-emerald-dark">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold text-forest">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                  {benefit.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Studio Work */}
      {relatedPhotos.length > 0 && (
        <section className="section-padding bg-ivory">
          <div className="container-agency">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="eyebrow">Selected Studio Work</p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-forest">
                  {service.galleryFilter} Showcase
                </h2>
              </div>
              <Link
                href="/gallery"
                className="text-sm font-semibold text-forest underline decoration-emerald-brand underline-offset-8 hover:text-emerald-dark"
              >
                Explore All {GALLERY_PHOTOS.length} Photographs
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPhotos.map((photo) => (
                <Link
                  key={photo.id}
                  href="/gallery"
                  className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-ivory-border bg-forest"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Enquiry CTA */}
      <section className="bg-forest py-20 text-white">
        <div className="container-agency flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="eyebrow-dark">Discuss Your Brief</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl">
              Planning a {service.title} Project?
            </h2>
            <p className="mt-3 text-base text-white/75">
              Tell us about your timeline and requirements. We will prepare a
              clear, tailored quotation with no obligation.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href={`/book-now?service=${encodeURIComponent(service.slug)}`}
              className="btn-accent"
            >
              Book {service.shortTitle}
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href={`/quote?service=${encodeURIComponent(service.title)}`}
              className="btn-outline-light"
            >
              Request a Quotation
            </Link>
            <Link href="/contact" className="btn-outline-light">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Explore Other Services */}
      <section className="section-padding bg-white">
        <div className="container-agency">
          <h2 className="font-serif text-2xl font-semibold text-forest">
            Explore Our Other Services
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group border border-ivory-border bg-ivory/40 p-6 transition-colors hover:border-emerald-brand hover:bg-white"
              >
                <p className="text-[11px] font-semibold uppercase tracking-editorial text-emerald-dark">
                  {item.discipline}
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-forest group-hover:text-emerald-dark">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-charcoal-muted">
                  {item.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
