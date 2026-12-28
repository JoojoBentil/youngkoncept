import type { Metadata } from "next";
import Link from "next/link";
import GroupedGallery from "@/components/GroupedGallery";
import { ArrowRightIcon } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import { GALLERY_PHOTOS } from "@/lib/gallery-photos";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse the complete Young Koncept photography gallery grouped by collection — Studio & Portraits, Fashion & Editorial, Events & Location, and Commercial & Lifestyle.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Complete Gallery"
        title="All Collections Grouped by Discipline"
        description={`Explore all ${GALLERY_PHOTOS.length} photographs from Young Koncept organised into four curated collections. Jump directly to any collection below or open any image in full-screen view.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
      />

      <section className="section-padding bg-ivory">
        <div className="container-agency">
          <GroupedGallery />
        </div>
      </section>

      <section className="bg-forest py-20 text-white">
        <div className="container-agency text-center">
          <p className="eyebrow-dark">Commission Our Studio</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl">
            Ready to Plan Your Own Session?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/80">
            Tell us about your preferred style, location, and date. Our London
            studio will prepare a clear, tailored quotation.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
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
