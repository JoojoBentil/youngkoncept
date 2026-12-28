import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import {
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { SERVICES } from "@/lib/services";
import { LEGAL_LINKS, MAIN_NAV_LINKS, SITE_CONFIG } from "@/lib/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-forest text-white">
      <div className="container-agency py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="YOUNG KONCEPT homepage"
              className="inline-block"
            >
              <BrandLogo variant="light" />
            </Link>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              A creative agency in London specialising in editorial and
              commercial photography, cinematic videography, and refined graphic
              design.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact Young Koncept on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-white/80 transition-colors hover:border-emerald-brand hover:text-leaf"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com/youngkoncept"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Young Koncept on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-white/80 transition-colors hover:border-emerald-brand hover:text-leaf"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href="https://tiktok.com/@youngkoncept"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Young Koncept on TikTok"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-white/80 transition-colors hover:border-emerald-brand hover:text-leaf"
              >
                <TikTokIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-editorial text-leaf">
              Navigation
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {MAIN_NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/75 transition-colors hover:text-leaf"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/book-now"
                  className="font-medium text-leaf transition-colors hover:text-white"
                >
                  Book Now
                </Link>
              </li>
              <li>
                <Link
                  href="/quote"
                  className="text-white/75 transition-colors hover:text-leaf"
                >
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-editorial text-leaf">
              Services
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-white/75 transition-colors hover:text-leaf"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Contact Column */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-editorial text-leaf">
              London Studio
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                <span>{SITE_CONFIG.location.full}</span>
              </li>
              <li className="flex items-start gap-3">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                <div className="flex flex-col space-y-1">
                  {SITE_CONFIG.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="transition-colors hover:text-leaf"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="break-all transition-colors hover:text-leaf"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Domain Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>
              © {currentYear} {SITE_CONFIG.name}. All rights reserved.
            </p>
            <p>
              London ·{" "}
              <a
                href={SITE_CONFIG.domain}
                className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-leaf"
              >
                {SITE_CONFIG.displayDomain}
              </a>
            </p>
          </div>

          <nav
            aria-label="Legal navigation"
            className="flex flex-wrap gap-x-6 gap-y-2"
          >
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-leaf"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
