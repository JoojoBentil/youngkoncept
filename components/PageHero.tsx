import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: { label: string; href?: string }[];
  ctaLabel?: string;
  ctaHref?: string;
}

export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  ctaLabel,
  ctaHref,
}: PageHeroProps) {
  return (
    <section className="bg-forest py-16 text-white sm:py-20 lg:py-24">
      <div className="container-agency">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-white/65">
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true">/</span>}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-leaf"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-leaf">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="max-w-3xl">
          <p className="eyebrow-dark">{eyebrow}</p>
          <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <div
            aria-hidden="true"
            className="brand-rule-dark mt-6"
          />
          <p className="mt-6 text-base leading-relaxed text-white/80 sm:text-lg">
            {description}
          </p>

          {ctaLabel && ctaHref && (
            <div className="mt-8">
              <Link href={ctaHref} className="btn-accent">
                {ctaLabel}
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
