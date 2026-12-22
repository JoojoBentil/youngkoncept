import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import MediaFrame from "@/components/MediaFrame";
import PageHero from "@/components/PageHero";
import { SITE_MEDIA } from "@/lib/media";
import { CORE_VALUES } from "@/lib/process";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Young Koncept — a photography, videography, and graphic design creative studio in Accra, Ghana.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Young Koncept"
        title="Visual Storytelling Guided by Strategy and Craft"
        description="Based in Accra, Ghana, Young Koncept unites editorial photography, cinematic videography, and refined graphic design to help individuals and organisations stand out with credibility."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Company Introduction */}
      <section className="section-padding bg-ivory">
        <div className="container-agency">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="eyebrow">Company Introduction</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-forest sm:text-4xl">
                We Energise Brands to Achieve Maximum Impact
              </h2>
              <div aria-hidden="true" className="mt-6 h-px w-16 bg-leaf" />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-charcoal">
                <p>
                  <strong className="font-semibold text-forest">
                    Young Koncept
                  </strong>{" "}
                  is an independent photography, videography, and graphic design
                  studio based in Accra, Ghana. We deliver art-directed
                  portraiture, fashion and commercial shoots, cinematic event
                  and brand films, and refined visual design.
                </p>
                <p className="text-charcoal-muted">
                  Every organisation and milestone depends on clear, memorable
                  visual communication. We help you define your visual presence
                  and communicate it to the people who matter most — clients,
                  audiences, and collaborators — with precision and elegance.
                </p>
                <p className="pt-2 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-dark">
                  {SITE_CONFIG.tagline}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <MediaFrame
                asset={SITE_MEDIA.aboutStudio}
                aspectClass="aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 50vw"
                tone="dark"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-white">
        <div className="container-agency">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="border border-ivory-border bg-ivory/60 p-8 sm:p-10">
              <p className="eyebrow">Our Mission</p>
              <h2 className="mt-3 font-serif text-2xl font-semibold text-forest sm:text-3xl">
                Sustainably Energising Client Brands
              </h2>
              <p className="mt-4 text-base leading-relaxed text-charcoal">
                Our mission is to immensely and sustainably energise the brands
                and visual stories of our clients — positioning them to stand
                out with confidence, maximise return on investment, and realise
                their vision.
              </p>
            </div>

            <div className="border border-forest bg-forest p-8 text-white sm:p-10">
              <p className="eyebrow-dark">Our Vision</p>
              <h2 className="mt-3 font-serif text-2xl font-semibold text-white sm:text-3xl">
                Setting the Benchmark for Visual Excellence
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/80">
                To be the trusted photography, cinematography, and design
                partner of choice for ambitious businesses and individuals —
                known for dependable craftsmanship, refined aesthetics, and
                international-standard delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-ivory">
        <div className="container-agency">
          <div className="max-w-2xl">
            <p className="eyebrow">Core Values</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-forest sm:text-4xl">
              Four Principles That Shape Every Engagement
            </h2>
            <p className="mt-4 text-base text-charcoal-muted">
              Before launching any shoot, film, or design commission, we guide
              our work through four essential questions.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {CORE_VALUES.map((value) => (
              <div
                key={value.title}
                className="border border-ivory-border bg-white p-8 shadow-card"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-sm font-semibold text-emerald-dark">
                    {value.number}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-forest">
                    {value.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm font-medium italic text-forest/90">
                  &ldquo;{value.question}&rdquo;
                </p>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Creative Philosophy & Studio */}
      <section className="section-padding bg-white">
        <div className="container-agency">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <MediaFrame
                asset={SITE_MEDIA.aboutPhilosophy}
                aspectClass="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 50vw"
                tone="light"
              />
            </div>

            <div className="lg:col-span-6">
              <p className="eyebrow">Creative Philosophy</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-forest sm:text-4xl">
                Clarity, Discipline &amp; Craft in Every Detail
              </h2>
              <p className="mt-5 text-base leading-relaxed text-charcoal">
                Great visual work is never accidental. By keeping photography,
                filmmaking, and graphic design closely connected, we ensure
                every portrait, campaign film, and brand layout shares one
                cohesive aesthetic standard.
              </p>
              <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
                From our studio at Nungua Beach Road in Accra, our creative team
                works directly with clients from initial brief through final
                handover — ensuring every deliverable is polished, accurate, and
                aligned with your objectives.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/process" className="btn-primary">
                  Explore Our Process
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link href="/contact" className="btn-outline">
                  Visit or Contact Our Studio
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
