"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowRightIcon, CloseIcon } from "@/components/Icons";
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  type GalleryPhoto,
} from "@/lib/gallery-photos";

const GROUP_DESCRIPTIONS: Record<
  Exclude<(typeof GALLERY_CATEGORIES)[number], "All">,
  string
> = {
  "Studio & Portraits":
    "Editorial studio portraiture, beauty sessions, maternity fine art, and executive profiles crafted with controlled studio lighting.",
  "Fashion & Editorial":
    "Location fashion editorials, urban lifestyle storytelling, evening luxury portraits, and cultural fashion photography.",
  "Events & Location":
    "Celebration group portraits, milestone gatherings, and golden-hour outdoor event coverage.",
  "Commercial & Lifestyle":
    "Commercial culinary and brand photography alongside warm studio family sessions.",
};

export default function GroupedGallery() {
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null);

  const groups = useMemo(() => {
    const categories = GALLERY_CATEGORIES.filter(
      (cat): cat is Exclude<typeof cat, "All"> => cat !== "All"
    );
    return categories.map((category) => ({
      category,
      slug: category.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      description: GROUP_DESCRIPTIONS[category],
      photos: GALLERY_PHOTOS.filter((p) => p.category === category),
    }));
  }, []);

  const flatPhotos: GalleryPhoto[] = useMemo(
    () => groups.flatMap((g) => g.photos),
    [groups]
  );

  const selectedIndex = useMemo(
    () =>
      selectedPhotoId
        ? flatPhotos.findIndex((p) => p.id === selectedPhotoId)
        : -1,
    [flatPhotos, selectedPhotoId]
  );

  const selectedPhoto =
    selectedIndex >= 0 ? flatPhotos[selectedIndex] : null;

  const showPrev = useCallback(() => {
    if (selectedIndex < 0) return;
    const prevIdx =
      selectedIndex === 0 ? flatPhotos.length - 1 : selectedIndex - 1;
    setSelectedPhotoId(flatPhotos[prevIdx].id);
  }, [flatPhotos, selectedIndex]);

  const showNext = useCallback(() => {
    if (selectedIndex < 0) return;
    const nextIdx =
      selectedIndex === flatPhotos.length - 1 ? 0 : selectedIndex + 1;
    setSelectedPhotoId(flatPhotos[nextIdx].id);
  }, [flatPhotos, selectedIndex]);

  useEffect(() => {
    if (selectedIndex < 0) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedPhotoId(null);
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, showPrev, showNext]);

  return (
    <div>
      {/* Jump-to-Collection Bar */}
      <nav
        aria-label="Gallery collections"
        className="flex flex-wrap items-center gap-2.5 border-b border-ivory-border pb-6"
      >
        {groups.map((group) => (
          <a
            key={group.slug}
            href={`#${group.slug}`}
            className="inline-flex items-center gap-2 rounded-sm border border-ivory-border bg-white px-4 py-2.5 text-sm font-medium text-forest transition-colors hover:border-emerald-brand hover:bg-forest hover:text-white"
          >
            <span>{group.category}</span>
            <span className="text-xs text-emerald-dark group-hover:text-leaf">
              ({group.photos.length})
            </span>
          </a>
        ))}
      </nav>

      {/* Grouped Sections */}
      <div className="mt-12 space-y-20">
        {groups.map((group, groupIndex) => (
          <section
            key={group.slug}
            id={group.slug}
            aria-labelledby={`heading-${group.slug}`}
            className="scroll-mt-28"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-ivory-border pb-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="eyebrow">
                  Collection 0{groupIndex + 1} · {group.photos.length} Photographs
                </p>
                <h2
                  id={`heading-${group.slug}`}
                  className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl"
                >
                  {group.category}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-muted sm:text-base">
                  {group.description}
                </p>
              </div>
              <Link
                href="/quote?service=Photography"
                className="btn-outline shrink-0 px-4 py-2.5 text-xs"
              >
                Book This Style
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
              {group.photos.map((photo) => (
                <figure
                  key={photo.id}
                  className="mb-4 break-inside-avoid overflow-hidden rounded-xl border border-ivory-border bg-white shadow-card transition-colors hover:border-emerald-brand"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedPhotoId(photo.id)}
                    aria-label={`View full photograph: ${photo.alt}`}
                    className="group relative block w-full overflow-hidden bg-forest-deep text-left"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/35 to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <p className="text-[10px] font-semibold uppercase tracking-editorial text-leaf">
                        {photo.subCategory}
                      </p>
                    </div>
                  </button>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && selectedIndex >= 0 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/95 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setSelectedPhotoId(null)}
        >
          <div
            className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-sm bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ivory-border px-4 py-3 sm:px-5 sm:py-3.5">
              <div className="min-w-0 flex-1">
                <p className="truncate text-[10px] font-semibold uppercase tracking-editorial text-emerald-dark sm:text-[11px]">
                  {selectedPhoto.category} · {selectedPhoto.subCategory}
                </p>
                <h3
                  id="gallery-lightbox-title"
                  className="mt-0.5 font-serif text-base font-semibold text-forest sm:text-lg"
                >
                  Photograph {selectedIndex + 1} of {flatPhotos.length}
                </h3>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photograph"
                  className="min-h-[40px] rounded-sm border border-ivory-border px-2.5 py-2 text-xs font-medium text-forest transition-colors hover:border-forest sm:px-3"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="min-h-[40px] rounded-sm border border-ivory-border px-2.5 py-2 text-xs font-medium text-forest transition-colors hover:border-forest sm:px-3"
                >
                  Next
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPhotoId(null)}
                  aria-label="Close photograph preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-ivory-border text-forest transition-colors hover:border-forest"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-forest-deep p-3 sm:p-4">
              <div className="relative h-[55vh] w-full overflow-hidden rounded-xl sm:h-[68vh]">
                <Image
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  fill
                  sizes="90vw"
                  className="rounded-xl object-contain"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ivory-border bg-white px-5 py-4">
              <p className="text-xs text-charcoal-muted">
                Use left/right arrow keys to browse · Press Escape to close
              </p>
              <Link
                href="/quote?service=Photography"
                className="btn-primary px-4 py-2 text-xs"
              >
                Book a Similar Session
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
