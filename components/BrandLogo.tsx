import Image from "next/image";
import { BRAND_LOGOS } from "@/lib/media";

interface BrandLogoProps {
  /** "dark" for Soft Ivory / Pure White backgrounds; "light" for Deep Forest Green backgrounds */
  variant?: "dark" | "light";
  showTagline?: boolean;
}

export default function BrandLogo({
  variant = "dark",
  showTagline = false,
}: BrandLogoProps) {
  const logoSrc = variant === "light" ? BRAND_LOGOS.light : BRAND_LOGOS.dark;

  if (logoSrc) {
    return (
      <span className="inline-flex items-center gap-3">
        <Image
          src={logoSrc}
          alt="YOUNG KONCEPT"
          width={168}
          height={42}
          className="h-9 w-auto object-contain"
          priority
        />
      </span>
    );
  }

  return (
    <span className="inline-flex flex-col leading-none">
      <span className="font-serif text-xl sm:text-2xl font-bold tracking-[0.12em]">
        <span className={variant === "light" ? "text-white" : "text-forest"}>
          YOUNG
        </span>
        <span className="text-leaf">KONCEPT</span>
        <span
          className={`ml-0.5 align-super text-[10px] font-sans font-normal ${
            variant === "light" ? "text-white/70" : "text-forest/65"
          }`}
        >
          ®
        </span>
      </span>
      {showTagline && (
        <span
          className={`mt-1 text-[10px] font-sans uppercase tracking-[0.22em] ${
            variant === "light" ? "text-white/65" : "text-charcoal-muted"
          }`}
        >
          CREATIVITY · QUALITY · EXCELLENCE
        </span>
      )}
    </span>
  );
}
