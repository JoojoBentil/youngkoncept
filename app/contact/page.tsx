import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import {
  ArrowRightIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import PageHero from "@/components/PageHero";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Young Koncept in London for photography, videography, and graphic design enquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Speak With Our London Creative Studio"
        description="Whether you have a quick question or want to discuss an upcoming brief, our team is reachable by form, telephone, email, or WhatsApp."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        ctaLabel="Start a Booking Enquiry"
        ctaHref="/book-now"
      />

      <section className="section-padding bg-ivory">
        <div className="container-agency">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Contact Details Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="border border-ivory-border bg-white p-7 shadow-card">
                <p className="eyebrow">Direct Channels</p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-forest">
                  Studio Information
                </h2>

                <ul className="mt-6 space-y-5 text-sm text-charcoal">
                  <li className="flex items-start gap-3">
                    <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-dark" />
                    <div>
                      <p className="font-semibold text-forest">Telephone</p>
                      <div className="mt-1 flex flex-col space-y-1">
                        {SITE_CONFIG.phones.map((phone) => (
                          <a
                            key={phone.href}
                            href={phone.href}
                            className="text-charcoal-muted transition-colors hover:text-forest"
                          >
                            {phone.display}
                          </a>
                        ))}
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-dark" />
                    <div>
                      <p className="font-semibold text-forest">Email</p>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="mt-1 block break-all text-charcoal-muted transition-colors hover:text-forest"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-dark" />
                    <div>
                      <p className="font-semibold text-forest">Location</p>
                      <p className="mt-1 leading-relaxed text-charcoal-muted">
                        {SITE_CONFIG.location.full}
                      </p>
                    </div>
                  </li>
                </ul>
                <div className="mt-6 border-t border-ivory-border pt-6">
                  <p className="text-xs font-semibold uppercase tracking-editorial text-emerald-dark">
                    Ready to Book?
                  </p>
                  <p className="mt-1.5 text-sm text-charcoal-muted">
                    Submit a structured Photography, Videography, or Graphic
                    Design project brief and receive a booking reference.
                  </p>
                  <Link href="/book-now" className="btn-primary mt-4 w-full">
                    Book Now
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="border border-forest bg-forest p-7 text-white">
                <p className="eyebrow-dark">Instant Messaging</p>
                <h2 className="mt-2 font-serif text-xl font-semibold text-white">
                  Prefer WhatsApp?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Reach our team directly on WhatsApp for quick availability
                  checks, booking questions, or planning your session in London.
                </p>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent mt-5 w-full"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Chat on WhatsApp
                </a>

                <div className="mt-6 flex items-center gap-4 border-t border-white/10 pt-5 text-xs text-white/75">
                  <a
                    href="https://instagram.com/youngkoncept"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-leaf"
                  >
                    <InstagramIcon className="h-4 w-4" />
                    Instagram
                  </a>
                  <a
                    href="https://tiktok.com/@youngkoncept"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-leaf"
                  >
                    <TikTokIcon className="h-4 w-4" />
                    TikTok
                  </a>
                </div>
              </div>
            </aside>

            {/* Contact Form */}
            <div className="border border-ivory-border bg-white p-7 shadow-card sm:p-10 lg:col-span-8">
              <p className="eyebrow">Send a Message</p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-forest sm:text-3xl">
                General Enquiry Form
              </h2>
              <p className="mt-2 text-sm text-charcoal-muted">
                Fields marked with <span className="text-emerald-dark">*</span> are
                required. Looking for a formal project estimate?{" "}
                <a
                  href="/quote"
                  className="font-medium text-forest underline decoration-emerald-brand underline-offset-4 hover:text-emerald-dark"
                >
                  Use our Quotation Form instead
                </a>
                .
              </p>

              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
