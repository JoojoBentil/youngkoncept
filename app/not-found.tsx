import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="section-padding bg-ivory">
      <div className="container-agency">
        <div className="mx-auto max-w-xl border border-ivory-border bg-white p-10 text-center shadow-card sm:p-14">
          <p className="eyebrow">404 · Page Not Found</p>
          <h1 className="mt-4 font-serif text-3xl font-semibold text-forest sm:text-4xl">
            We Could Not Locate That Page
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-charcoal-muted sm:text-base">
            The page you requested may have been moved or does not exist. Use
            the links below to explore Young Koncept&apos;s services or return
            to the homepage.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/" className="btn-primary">
              Return Home
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link href="/services" className="btn-outline">
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
