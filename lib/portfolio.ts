import type { MediaAsset } from "./media";

export type PortfolioCategory =
  | "All"
  | "Photography"
  | "Videography"
  | "Branding & Graphic Design"
  | "Printing";

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  subCategory: string;
  summary: string;
  scope: string[];
  featured: boolean;
  aspect: "landscape" | "portrait" | "wide" | "square";
  /** True when awaiting uploaded project samples for this discipline. */
  isPlaceholder: boolean;
  media: MediaAsset;
  /** Optional video path under public/videos/ for videography showcases */
  videoSrc?: string | null;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Photography",
  "Videography",
  "Branding & Graphic Design",
  "Printing",
];

/**
 * Centralised Portfolio Catalogue
 * -------------------------------
 * Photography projects below showcase real Young Koncept studio, editorial,
 * brand, family, and event photographs.
 *
 * Videography, Branding & Graphic Design, and Printing slots remain clearly
 * labelled placeholders until actual project samples for those disciplines are uploaded.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "proj-photo-duo",
    slug: "studio-duo-editorial-portraiture",
    title: "Studio Duo & Beauty Editorial",
    category: "Photography",
    subCategory: "Studio & Beauty",
    summary:
      "Refined studio beauty and editorial portraiture crafted with controlled lighting and natural skin-tone grading.",
    scope: ["Studio Lighting", "Beauty Direction", "Editorial Retouching"],
    featured: true,
    aspect: "landscape",
    isPlaceholder: false,
    media: {
      src: "/images/portfolio/studio-duo-editorial.jpg",
      recommendedPath: "/images/portfolio/studio-duo-editorial.jpg",
      alt: "Studio duo beauty and fashion portrait photographed by Young Koncept",
      placeholderLabel: "Studio Duo & Beauty Editorial",
      recommendedDimensions: "1600 × 1068 px",
      width: 1600,
      height: 1068,
    },
  },
  {
    id: "proj-photo-executive",
    slug: "executive-studio-portraiture",
    title: "Executive & Personal Brand Portraiture",
    category: "Photography",
    subCategory: "Corporate & Editorial",
    summary:
      "Clean, warm studio portraiture styled for executive profiles, editorial features, and personal branding.",
    scope: ["Art Direction", "Studio Portraiture", "Colour Grading"],
    featured: true,
    aspect: "portrait",
    isPlaceholder: false,
    media: {
      src: "/images/portfolio/executive-studio-portrait.jpg",
      recommendedPath: "/images/portfolio/executive-studio-portrait.jpg",
      alt: "Executive studio portrait in tailored attire photographed by Young Koncept",
      placeholderLabel: "Executive Studio Portraiture",
      recommendedDimensions: "943 × 1400 px",
      width: 943,
      height: 1400,
    },
  },
  {
    id: "proj-photo-culinary",
    slug: "culinary-commercial-brand-shoot",
    title: "Commercial Culinary & Brand Photography",
    category: "Photography",
    subCategory: "Commercial & Brand",
    summary:
      "Authentic commercial brand photography capturing culinary craftsmanship for hospitality, packaging, and digital campaigns.",
    scope: ["Brand Photography", "Commercial Direction", "On-Location Lighting"],
    featured: true,
    aspect: "portrait",
    isPlaceholder: false,
    media: {
      src: "/images/portfolio/culinary-brand-shoot.jpg",
      recommendedPath: "/images/portfolio/culinary-brand-shoot.jpg",
      alt: "Commercial culinary brand portrait of a chef preparing ingredients, photographed by Young Koncept",
      placeholderLabel: "Commercial Culinary Brand Shoot",
      recommendedDimensions: "1015 × 1400 px",
      width: 1015,
      height: 1400,
    },
  },
  {
    id: "proj-photo-family",
    slug: "family-milestone-studio-session",
    title: "Family & Milestone Studio Session",
    category: "Photography",
    subCategory: "Family & Portraits",
    summary:
      "Warm, timeless studio family portraiture capturing genuine connection in a bright, refined setting.",
    scope: ["Studio Session", "Family Portraiture", "Print-Ready Delivery"],
    featured: true,
    aspect: "landscape",
    isPlaceholder: false,
    media: {
      src: "/images/portfolio/family-studio-session.jpg",
      recommendedPath: "/images/portfolio/family-studio-session.jpg",
      alt: "Warm studio family portrait photographed by Young Koncept",
      placeholderLabel: "Family Studio Session",
      recommendedDimensions: "1600 × 1068 px",
      width: 1600,
      height: 1068,
    },
  },
  {
    id: "proj-photo-london",
    slug: "london-lifestyle-fashion-editorial",
    title: "Urban Lifestyle & Fashion Editorial",
    category: "Photography",
    subCategory: "Fashion & Location",
    summary:
      "On-location lifestyle and fashion storytelling pairing classic city landmarks with crisp editorial framing.",
    scope: ["Location Shoot", "Fashion Direction", "Colour Grading"],
    featured: true,
    aspect: "portrait",
    isPlaceholder: false,
    media: {
      src: "/images/portfolio/london-lifestyle-editorial.jpg",
      recommendedPath: "/images/portfolio/london-lifestyle-editorial.jpg",
      alt: "Urban lifestyle fashion portrait beside a classic red telephone box, photographed by Young Koncept",
      placeholderLabel: "Urban Lifestyle Editorial",
      recommendedDimensions: "1120 × 1400 px",
      width: 1120,
      height: 1400,
    },
  },
  {
    id: "proj-photo-event",
    slug: "golden-hour-event-coverage",
    title: "Golden-Hour Event & Group Coverage",
    category: "Photography",
    subCategory: "Events & Lifestyle",
    summary:
      "Candid, atmospheric event photography capturing celebration, energy, and group portraits in natural evening light.",
    scope: ["Event Coverage", "Candid Storytelling", "Gallery Delivery"],
    featured: true,
    aspect: "landscape",
    isPlaceholder: false,
    media: {
      src: "/images/portfolio/golden-hour-event-coverage.jpg",
      recommendedPath: "/images/portfolio/golden-hour-event-coverage.jpg",
      alt: "Outdoor golden-hour group event photography captured by Young Koncept",
      placeholderLabel: "Golden-Hour Event Coverage",
      recommendedDimensions: "1600 × 1068 px",
      width: 1600,
      height: 1068,
    },
  },
  {
    id: "proj-photo-beauty",
    slug: "beauty-glamour-studio-portrait",
    title: "Beauty & Glamour Studio Feature",
    category: "Photography",
    subCategory: "Beauty & Studio",
    summary:
      "High-definition beauty portraiture showcasing sculpted studio lighting and polished editorial finishing.",
    scope: ["Beauty Lighting", "Close-Up Portraiture", "High-End Retouching"],
    featured: false,
    aspect: "portrait",
    isPlaceholder: false,
    media: {
      src: "/images/portfolio/beauty-editorial-portrait.jpg",
      recommendedPath: "/images/portfolio/beauty-editorial-portrait.jpg",
      alt: "Close-up studio beauty editorial portrait photographed by Young Koncept",
      placeholderLabel: "Beauty & Glamour Editorial",
      recommendedDimensions: "969 × 1400 px",
      width: 969,
      height: 1400,
    },
  },
  {
    id: "proj-photo-evening",
    slug: "evening-luxury-fashion-editorial",
    title: "Evening Luxury & Interior Editorial",
    category: "Photography",
    subCategory: "Fashion & Editorial",
    summary:
      "Moody interior fashion photography balancing ambient lounge lighting with crisp subject definition.",
    scope: ["Fashion Styling", "Interior Lighting", "Editorial Finish"],
    featured: false,
    aspect: "portrait",
    isPlaceholder: false,
    media: {
      src: "/images/portfolio/evening-fashion-editorial.jpg",
      recommendedPath: "/images/portfolio/evening-fashion-editorial.jpg",
      alt: "Evening luxury interior fashion portrait photographed by Young Koncept",
      placeholderLabel: "Evening Luxury Editorial",
      recommendedDimensions: "1120 × 1400 px",
      width: 1120,
      height: 1400,
    },
  },
  {
    id: "proj-photo-group",
    slug: "celebration-group-studio-portraits",
    title: "Milestone & Group Studio Portraits",
    category: "Photography",
    subCategory: "Celebrations & Studio",
    summary:
      "Coordinated group portraiture designed for birthdays, anniversaries, and shared milestone celebrations.",
    scope: ["Group Direction", "Studio Lighting", "Curated Prints"],
    featured: false,
    aspect: "portrait",
    isPlaceholder: false,
    media: {
      src: "/images/portfolio/celebration-group-portrait.jpg",
      recommendedPath: "/images/portfolio/celebration-group-portrait.jpg",
      alt: "Group celebration portrait in a bright modern studio photographed by Young Koncept",
      placeholderLabel: "Milestone Group Portraits",
      recommendedDimensions: "1120 × 1400 px",
      width: 1120,
      height: 1400,
    },
  },
  {
    id: "proj-photo-maternity",
    slug: "maternity-fine-art-studio-portrait",
    title: "Maternity & Fine Art Studio Session",
    category: "Photography",
    subCategory: "Maternity & Portraits",
    summary:
      "Graceful fine-art maternity portraiture photographed with soft directional light and minimalist studio styling.",
    scope: ["Maternity Session", "Fine Art Direction", "Tonal Retouching"],
    featured: false,
    aspect: "portrait",
    isPlaceholder: false,
    media: {
      src: "/images/portfolio/maternity-fine-art.jpg",
      recommendedPath: "/images/portfolio/maternity-fine-art.jpg",
      alt: "Maternity fine-art studio portrait photographed by Young Koncept",
      placeholderLabel: "Maternity Fine Art Portrait",
      recommendedDimensions: "897 × 1400 px",
      width: 897,
      height: 1400,
    },
  },
  {
    id: "proj-photo-menswear",
    slug: "menswear-architectural-editorial",
    title: "Menswear & Architectural Editorial",
    category: "Photography",
    subCategory: "Fashion & Menswear",
    summary:
      "Structured outdoor menswear portraiture combining tailored silhouettes with clean contemporary architecture.",
    scope: ["Menswear Editorial", "Architectural Framing", "Natural Light"],
    featured: false,
    aspect: "portrait",
    isPlaceholder: false,
    media: {
      src: "/images/portfolio/menswear-architectural-editorial.jpg",
      recommendedPath: "/images/portfolio/menswear-architectural-editorial.jpg",
      alt: "Menswear architectural fashion portrait photographed by Young Koncept",
      placeholderLabel: "Menswear Architectural Editorial",
      recommendedDimensions: "1005 × 1400 px",
      width: 1005,
      height: 1400,
    },
  },
  {
    id: "proj-photo-cultural",
    slug: "cultural-fashion-outdoor-editorial",
    title: "Cultural Fashion & Outdoor Editorial",
    category: "Photography",
    subCategory: "Culture & Fashion",
    summary:
      "Vibrant cultural fashion photography set against natural outdoor landscapes with rich colour fidelity.",
    scope: ["Cultural Fashion", "Outdoor Portraiture", "Colour Grading"],
    featured: false,
    aspect: "portrait",
    isPlaceholder: false,
    media: {
      src: "/images/portfolio/cultural-fashion-editorial.jpg",
      recommendedPath: "/images/portfolio/cultural-fashion-editorial.jpg",
      alt: "Outdoor cultural fashion portrait photographed by Young Koncept",
      placeholderLabel: "Cultural Fashion Editorial",
      recommendedDimensions: "934 × 1400 px",
      width: 934,
      height: 1400,
    },
  },
  {
    id: "proj-video-brand",
    slug: "corporate-brand-film",
    title: "Corporate & Event Cinematography",
    category: "Videography",
    subCategory: "Commercial & Events",
    summary:
      "Multi-camera event documentation and narrative corporate film production edited for digital and presentation screens.",
    scope: ["Cinematography", "Audio Production", "Editing & Grade"],
    featured: false,
    aspect: "wide",
    isPlaceholder: true,
    videoSrc: null,
    media: {
      src: null,
      recommendedPath: "/images/portfolio/videography-corporate-film.webp",
      alt: "Corporate and event cinematography production still slot for Young Koncept",
      placeholderLabel: "Videography Showcase Slot",
      recommendedDimensions: "1600 × 900 px (16:9 widescreen)",
      width: 1600,
      height: 900,
    },
  },
  {
    id: "proj-brand-identity",
    slug: "brand-identity-system",
    title: "Brand Identity & Visual System",
    category: "Branding & Graphic Design",
    subCategory: "Identity & Collateral",
    summary:
      "Cohesive visual identity design spanning logotype, corporate stationery, brand guidelines, and digital templates.",
    scope: ["Brand Identity", "Graphic Design", "Digital Templates"],
    featured: false,
    aspect: "square",
    isPlaceholder: true,
    media: {
      src: null,
      recommendedPath: "/images/portfolio/branding-identity-system.webp",
      alt: "Brand identity and visual system showcase slot for Young Koncept",
      placeholderLabel: "Branding & Graphic Design Slot",
      recommendedDimensions: "1200 × 1200 px (1:1 square)",
      width: 1200,
      height: 1200,
    },
  },
  {
    id: "proj-print-3d-varnish",
    slug: "luxury-3d-varnish-stationery",
    title: "3D Spot Varnish & Metallic Print",
    category: "Printing",
    subCategory: "3D Print & Varnish",
    summary:
      "Executive business cards and bespoke stationery finished with raised 3D spot varnish and metallic gold highlights.",
    scope: ["3D Spot Varnish", "Gold & Silver Print", "Luxury Finishing"],
    featured: false,
    aspect: "landscape",
    isPlaceholder: true,
    media: {
      src: null,
      recommendedPath: "/images/portfolio/printing-3d-varnish.webp",
      alt: "Luxury 3D spot varnish and metallic print showcase slot for Young Koncept",
      placeholderLabel: "3D Spot Varnish & Print Slot",
      recommendedDimensions: "1400 × 1000 px (7:5 landscape)",
      width: 1400,
      height: 1000,
    },
  },
  {
    id: "proj-print-large-format",
    slug: "large-format-exhibition-branding",
    title: "Large Format Signage & Environmental Branding",
    category: "Printing",
    subCategory: "Large Format (1440dpi)",
    summary:
      "High-definition Mimaki large format prints produced for exhibition displays, interior wall graphics, and signage.",
    scope: ["1440dpi Large Format", "Environmental Graphics", "Production Finishing"],
    featured: false,
    aspect: "landscape",
    isPlaceholder: true,
    media: {
      src: null,
      recommendedPath: "/images/portfolio/printing-large-format.webp",
      alt: "Large format signage and environmental branding showcase slot for Young Koncept",
      placeholderLabel: "Large Format Print Slot",
      recommendedDimensions: "1400 × 1000 px (7:5 landscape)",
      width: 1400,
      height: 1000,
    },
  },
];
