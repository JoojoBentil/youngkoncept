/**
 * Centralised Media Registry for Young Koncept
 * --------------------------------------------
 * All site-wide hero, studio, process, and service visuals use web-optimised
 * copies of Young Koncept's real photographs stored under `public/images/`.
 */

export interface MediaAsset {
  src: string | null;
  recommendedPath: string;
  alt: string;
  placeholderLabel: string;
  recommendedDimensions: string;
  width: number;
  height: number;
}

export const BRAND_LOGOS = {
  /** Official Young Koncept logo for Deep Forest Green surfaces (Header & Footer) */
  light: "/images/branding/young-logo.png" as string | null,
  /** Optional dark-text variant for light surfaces */
  dark: null as string | null,
};

export const SITE_MEDIA: Record<string, MediaAsset> = {
  heroBackground: {
    src: "/images/backgrounds/hero-showcase.jpg",
    recommendedPath: "/images/backgrounds/hero-showcase.jpg",
    alt: "Editorial studio beauty portrait captured by Young Koncept",
    placeholderLabel: "Hero Feature Photograph",
    recommendedDimensions: "1108 × 1600 px (portrait)",
    width: 1108,
    height: 1600,
  },
  aboutStudio: {
    src: "/images/team/studio-overview.jpg",
    recommendedPath: "/images/team/studio-overview.jpg",
    alt: "Executive studio portrait photographed by Young Koncept in a clean editorial setting",
    placeholderLabel: "Agency Studio & Creative Environment",
    recommendedDimensions: "1011 × 1500 px (portrait)",
    width: 1011,
    height: 1500,
  },
  aboutPhilosophy: {
    src: "/images/backgrounds/creative-direction.jpg",
    recommendedPath: "/images/backgrounds/creative-direction.jpg",
    alt: "Warm editorial studio portrait demonstrating Young Koncept's creative direction and lighting",
    placeholderLabel: "Creative Direction & Studio Detail",
    recommendedDimensions: "1600 × 1283 px (landscape)",
    width: 1600,
    height: 1283,
  },
  processBanner: {
    src: "/images/backgrounds/process-workflow.jpg",
    recommendedPath: "/images/backgrounds/process-workflow.jpg",
    alt: "Golden-hour outdoor event production captured by Young Koncept",
    placeholderLabel: "Event & Location Production",
    recommendedDimensions: "1800 × 1201 px (landscape)",
    width: 1800,
    height: 1201,
  },
  servicePhotography: {
    src: "/images/photography/service-photography.jpg",
    recommendedPath: "/images/photography/service-photography.jpg",
    alt: "Studio duo editorial portraiture photographed by Young Koncept",
    placeholderLabel: "Photography Showcase Image",
    recommendedDimensions: "1600 × 1068 px (landscape)",
    width: 1600,
    height: 1068,
  },
  serviceVideography: {
    src: "/images/portfolio/golden-hour-event-coverage.jpg",
    recommendedPath: "/images/portfolio/golden-hour-event-coverage.jpg",
    alt: "Cinematic outdoor event and lifestyle production by Young Koncept",
    placeholderLabel: "Videography Production Still",
    recommendedDimensions: "1600 × 1068 px (landscape)",
    width: 1600,
    height: 1068,
  },
  serviceGraphicDesign: {
    src: "/images/portfolio/culinary-brand-shoot.jpg",
    recommendedPath: "/images/portfolio/culinary-brand-shoot.jpg",
    alt: "Commercial brand visual direction and graphic design by Young Koncept",
    placeholderLabel: "Graphic Design & Brand Collateral",
    recommendedDimensions: "1015 × 1400 px (portrait)",
    width: 1015,
    height: 1400,
  },
};

/** Optional hero background video path under public/videos/, e.g. "/videos/hero-reel.mp4" */
export const HERO_VIDEO_SRC: string | null = null;
