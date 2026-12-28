import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, StarIcon, WhatsAppIcon } from "@/components/Icons";
import MediaFrame from "@/components/MediaFrame";
import { GALLERY_PHOTOS } from "@/lib/gallery-photos";
import { HERO_VIDEO_SRC, SITE_MEDIA } from "@/lib/media";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio";
import { CORE_VALUES, PROCESS_STEPS } from "@/lib/process";
import { SERVICES } from "@/lib/services";
import { SITE_CONFIG } from "@/lib/site";
import { TESTIMONIALS } from "@/lib/testimonials";

export default function HomePage() {
  const featuredProjects = PORTFOLIO_PROJECTS.filter((p) => p.featured).slice(
    0,
    6
  );

  return (
    <>
      {/* B. HERO SECTION */}
      <section className="relative overflow-hidden bg-forest text-white">
        {HERO_VIDEO_SRC ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          >
            <source src={HERO_VIDEO_SRC} type="video/mp4" />
          </video>
        ) : SITE_MEDIA.heroBackground.src ? (
          <Image
            src={SITE_MEDIA.heroBackground.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-top opacity-20"
          />
        ) : null}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-forest-deep/90 via-forest/85 to-forest"
        />

        <div className="container-agency relative z-10 py-20 sm:py-28 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow-dark">
                London · Creative &amp; Visual Studio
              </p>
              <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-6xl text-balance">
                Refined Photography, Cinematic Videography &amp; Graphic Design.
              </h1>
              <div aria-hidden="true" className="mt-7 h-px w-20 bg-leaf" />
              <p className="mt-7 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                Young Koncept energises brands and captures defining moments
                through editorial photography, cinematic film production, and
                thoughtful graphic design.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link href="/book-now" className="btn-accent">
                  Book Now
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link href="/services" className="btn-outline-light">
                  Explore Our Services
                </Link>
                <Link href="/gallery" className="btn-outline-light">
                  View Our Gallery
                </Link>
              </div>

              <p className="mt-10 text-xs font-semibold uppercase tracking-[0.24em] text-leaf">
                {SITE_CONFIG.tagline}
              </p>
            </div>

            <div className="lg:col-span-5">
              <MediaFrame
                asset={SITE_MEDIA.heroBackground}
                aspectClass="aspect-[4/5]"
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                tone="dark"
                className="shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* C. INTRODUCTION */}
      <section className="section-padding bg-ivory">
        <div className="container-agency">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <MediaFrame
                asset={SITE_MEDIA.aboutStudio}
                aspectClass="aspect-[4/5]"
                sizes="(max-width: 1024px) 100vw, 40vw"
                tone="light"
              />
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <p className="eyebrow">Who We Are</p>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-forest sm:text-4xl lg:text-5xl">
                A Creative Partner Built for Lasting Visual Impact
              </h2>
              <div aria-hidden="true" className="mt-6 h-px w-16 bg-leaf" />
              <p className="mt-6 text-base leading-relaxed text-charcoal sm:text-lg">
                Young Koncept is an independent photography, videography, and
                graphic design studio in London. We unite visual
                production and refined design so individuals and organisations
                communicate with clarity and distinction.
              </p>
              <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
                Every brand and milestone deserves visuals that feel intentional
                and timeless. We help you articulate your story through art-directed
                photography, cinematic video, and cohesive design.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-forest underline decoration-emerald-brand decoration-2 underline-offset-8 transition-colors hover:text-emerald-dark"
                >
                  Discover Our Agency
                  <ArrowRightIcon className="h-4 w-4 text-emerald-dark" />
                </Link>
                <Link href="/quote" className="btn-outline px-5 py-2.5 text-sm">
                  Start a Conversation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. SERVICES OVERVIEW (3 Core Services) */}
      <section className="section-padding bg-white">
        <div className="container-agency">
          <div className="flex flex-col justify-between gap-6 border-b border-ivory-border pb-10 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Our Capabilities</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-forest sm:text-4xl lg:text-5xl">
                Three Focused Creative Disciplines
              </h2>
            </div>
            <Link href="/services" className="btn-outline shrink-0">
              View All Services
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {SERVICES.map((service, index) => (
              <article
                key={service.slug}
                className="group flex flex-col overflow-hidden rounded-xl border border-ivory-border bg-ivory/40 transition-colors duration-200 hover:border-emerald-brand hover:bg-white"
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="block overflow-hidden p-3 pb-0"
                >
                  <MediaFrame
                    asset={service.media}
                    aspectClass="aspect-[4/3]"
                    tone={index % 2 === 0 ? "dark" : "light"}
                    showAssetSlot={false}
                    imageClassName="transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-[11px] font-semibold uppercase tracking-editorial text-emerald-dark">
                    {service.discipline}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-forest">
                    <Link
                      href={`/services/${service.slug}`}
                      className="transition-colors hover:text-emerald-dark"
                    >
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal-muted">
                    {service.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ivory-border pt-4">
                    <Link
                      href={`/book-now?service=${encodeURIComponent(service.slug)}`}
                      className="btn-primary px-4 py-2 text-xs"
                    >
                      Book {service.shortTitle}
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-editorial text-forest transition-colors hover:text-emerald-dark"
                    >
                      Explore
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* E. FEATURED PORTFOLIO */}
      <section className="section-padding bg-ivory">
        <div className="container-agency">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Selected Work</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-forest sm:text-4xl lg:text-5xl">
                Curated Portfolio Showcase
              </h2>
              <p className="mt-4 text-base text-charcoal-muted">
                Highlights from our {GALLERY_PHOTOS.length}-photograph archive
                spanning studio portraits, fashion editorials, commercial brand
                shoots, and milestone events.
              </p>
            </div>
            <Link href="/gallery" className="btn-primary shrink-0">
              Browse Full Gallery ({GALLERY_PHOTOS.length})
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          {/* Varied editorial grid */}
          <div className="mt-12 grid gap-6 md:grid-cols-12">
            {featuredProjects.map((project, index) => {
              const spanClass =
                index === 0
                  ? "md:col-span-7"
                  : index === 1
                  ? "md:col-span-5"
                  : index === 2
                  ? "md:col-span-5"
                  : index === 3
                  ? "md:col-span-7"
                  : "md:col-span-6";

              const aspectClass =
                index === 0 || index === 3
                  ? "aspect-[16/10]"
                  : "aspect-[4/3]";

              return (
                <article
                  key={project.id}
                  className={`group overflow-hidden rounded-xl border border-ivory-border bg-white ${spanClass}`}
                >
                  <Link href="/gallery" className="block">
                    <div className="p-3 pb-0">
                      <MediaFrame
                        asset={project.media}
                        aspectClass={aspectClass}
                        tone="dark"
                        imageClassName="transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-[11px] font-semibold uppercase tracking-editorial text-emerald-dark">
                          {project.category}
                        </p>
                        <span className="text-xs text-charcoal-muted">
                          {project.subCategory}
                        </span>
                      </div>
                      <h3 className="mt-2 font-serif text-xl font-semibold text-forest transition-colors group-hover:text-emerald-dark">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                        {project.summary}
                      </p>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* F. WHY CHOOSE YOUNG KONCEPT */}
      <section className="section-padding bg-forest text-white">
        <div className="container-agency">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow-dark">Why Young Koncept</p>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Strategy, Craft &amp; Execution Under One Roof
              </h2>
              <div aria-hidden="true" className="mt-6 h-px w-16 bg-leaf" />
              <p className="mt-6 text-sm leading-relaxed text-white/75 sm:text-base">
                Our mission is to sustainably energise client brands so they
                position effectively, maximise return on investment, and achieve
                their creative vision.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
              {CORE_VALUES.map((value) => (
                <div
                  key={value.title}
                  className="border border-white/10 bg-white/[0.03] p-7 transition-colors hover:border-leaf/60"
                >
                  <span className="font-serif text-sm font-semibold text-leaf">
                    {value.number}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* G. OUR PROCESS */}
      <section className="section-padding bg-white">
        <div className="container-agency">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">How We Work</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-forest sm:text-4xl lg:text-5xl">
                A Clear, Disciplined Client Journey
              </h2>
            </div>
            <Link href="/process" className="btn-outline shrink-0">
              View Full Process
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.slice(0, 4).map((step) => (
              <li
                key={step.number}
                className="border-t-2 border-emerald-brand bg-ivory/60 p-6"
              >
                <span className="font-serif text-2xl font-semibold text-emerald-dark">
                  {step.number}
                </span>
                <h3 className="mt-3 font-serif text-xl font-semibold text-forest">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                  {step.summary}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-ivory-border bg-ivory/40 px-6 py-4 text-sm text-charcoal">
            <span>
              Followed by{" "}
              <strong className="font-semibold text-forest">
                05 Creative Production
              </strong>
              ,{" "}
              <strong className="font-semibold text-forest">
                06 Quality Review
              </strong>
              , and{" "}
              <strong className="font-semibold text-forest">
                07 Final Delivery
              </strong>
              .
            </span>
            <Link
              href="/process"
              className="font-semibold text-forest underline decoration-emerald-brand underline-offset-4 hover:text-emerald-dark"
            >
              Read all 7 stages
            </Link>
          </div>
        </div>
      </section>

      {/* H. TESTIMONIALS */}
      <section className="section-padding bg-ivory">
        <div className="container-agency">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Client Perspectives</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-forest sm:text-4xl">
                Trusted by Individuals &amp; Growing Brands
              </h2>
            </div>
            <Link
              href="/testimonials"
              className="text-sm font-semibold text-forest underline decoration-emerald-brand underline-offset-8 hover:text-emerald-dark"
            >
              Read Client Feedback
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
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
                  <blockquote className="mt-5 text-sm leading-relaxed text-charcoal sm:text-base">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-8 flex items-center gap-4 border-t border-ivory-border pt-5">
                  <div
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest font-serif text-sm font-semibold text-leaf"
                  >
                    {item.initials}
                  </div>
                  <div>
                    <div className="font-serif text-base font-semibold text-forest">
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
        </div>
      </section>

      {/* I. FINAL CTA */}
      <section className="bg-forest py-20 text-white sm:py-24">
        <div className="container-agency">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow-dark">Begin Your Project</p>
            <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
              Ready to Elevate Your Brand or Capture Your Next Milestone?
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">
              Share your project requirements and receive a clear, tailored
              quotation from our London studio team.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link href="/book-now" className="btn-accent">
                Book Now
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="/quote" className="btn-outline-light">
                Request a Quotation
              </Link>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light"
              >
                <WhatsAppIcon className="h-4 w-4 text-leaf" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
