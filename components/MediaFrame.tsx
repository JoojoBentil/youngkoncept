import Image from "next/image";
import type { MediaAsset } from "@/lib/media";

interface MediaFrameProps {
  asset: MediaAsset;
  aspectClass?: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes?: string;
  tone?: "dark" | "light";
  /** Display recommended upload path subtly on placeholder frames */
  showAssetSlot?: boolean;
}

export default function MediaFrame({
  asset,
  aspectClass = "aspect-[16/10]",
  className = "",
  imageClassName = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  tone = "dark",
  showAssetSlot = true,
}: MediaFrameProps) {
  if (asset.src) {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-xl bg-forest ${aspectClass} ${className}`}
      >
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          priority={priority}
          sizes={sizes}
          className={`object-cover object-top ${imageClassName}`}
        />
      </div>
    );
  }

  const isDark = tone === "dark";

  return (
    <div
      role="img"
      aria-label={asset.alt}
      className={`relative flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border ${
        isDark
          ? "border-leaf/25 bg-forest text-white"
          : "border-ivory-border bg-ivory-dark/70 text-forest"
      } ${aspectClass} ${className}`}
    >
      {/* Subtle architectural corner marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-4 h-4 w-4 border-l border-t border-leaf/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-4 h-4 w-4 border-r border-t border-leaf/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-4 h-4 w-4 border-b border-l border-leaf/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 border-b border-r border-leaf/50"
      />

      <div className="relative z-10 mx-auto max-w-sm px-6 text-center">
        <div
          aria-hidden="true"
          className={`mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full border ${
            isDark
              ? "border-leaf/40 bg-white/5 text-leaf"
              : "border-leaf/50 bg-white text-emerald-dark"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            className="h-5 w-5"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <circle cx="9" cy="10" r="1.5" />
            <path d="m21 15-5-5L5 19" />
          </svg>
        </div>

        <p
          className={`font-serif text-base sm:text-lg font-medium ${
            isDark ? "text-white" : "text-forest"
          }`}
        >
          {asset.placeholderLabel}
        </p>

        {showAssetSlot && (
          <p
            className={`mt-1.5 text-[11px] font-sans tracking-wide ${
              isDark ? "text-white/60" : "text-charcoal-muted"
            }`}
          >
            Media slot · {asset.recommendedDimensions}
          </p>
        )}
      </div>
    </div>
  );
}
