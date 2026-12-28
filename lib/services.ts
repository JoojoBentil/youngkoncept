import { SITE_MEDIA, type MediaAsset } from "./media";

export type ServiceDiscipline = "Visual Production" | "Design & Identity";

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  discipline: ServiceDiscipline;
  tagline: string;
  summary: string;
  description: string[];
  deliverables: string[];
  benefits: {
    title: string;
    detail: string;
  }[];
  galleryFilter: "Studio & Portraits" | "Events & Location" | "Commercial & Lifestyle";
  media: MediaAsset;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "photography",
    title: "Photography",
    shortTitle: "Photography",
    discipline: "Visual Production",
    tagline:
      "Editorial, corporate, fashion, lifestyle, and event photography crafted with precision.",
    summary:
      "Professional photography for corporate organisations, commercial brands, portraits, fashion editorials, families, and milestone events across London and beyond.",
    description: [
      "Compelling photography shapes first impressions before a single word is read. At Young Koncept, our photography team combines technical discipline, intentional lighting, and art direction to produce imagery that elevates your personal or corporate presence.",
      "Whether documenting executive leadership, styling a fashion or beauty editorial, launching a brand campaign, or capturing weddings, graduations, and family milestones, every shoot is planned around your brief and colour-graded to an international standard.",
    ],
    deliverables: [
      "Studio & Editorial Portraiture",
      "Fashion, Beauty & Lifestyle Shoots",
      "Corporate & Executive Profiles",
      "Commercial & Brand Photography",
      "Events, Weddings & Milestone Coverage",
    ],
    benefits: [
      {
        title: "Art-Directed Consistency",
        detail:
          "Every frame aligns with your brand tone, styling, lighting, and visual identity.",
      },
      {
        title: "Digital & Publication Ready",
        detail:
          "High-resolution masters optimised for websites, press releases, campaigns, and fine-art prints.",
      },
      {
        title: "Reliable Production Workflow",
        detail:
          "Structured pre-shoot planning, punctual execution, and carefully curated post-production.",
      },
    ],
    galleryFilter: "Studio & Portraits",
    media: SITE_MEDIA.servicePhotography,
  },
  {
    slug: "videography",
    title: "Videography",
    shortTitle: "Videography",
    discipline: "Visual Production",
    tagline:
      "Cinematic visual storytelling from concept and filming to final colour grade.",
    summary:
      "Full-service video production, event cinematography, corporate films, editing, and post-production tailored for digital platforms, broadcasts, and private occasions.",
    description: [
      "Video is one of the most persuasive mediums for modern brands and unforgettable occasions. Young Koncept produces clear, cinematic visual stories built on disciplined cinematography, crisp audio capture, and thoughtful pacing.",
      "From corporate brand films and event highlights to wedding cinematography and multi-format digital cutdowns, we manage filming, editing, colour grading, and final delivery under one roof.",
    ],
    deliverables: [
      "Corporate & Brand Films",
      "Event & Conference Coverage",
      "Wedding Cinematography",
      "Professional Editing & Colour Grading",
      "Multi-Platform Digital Cutdowns",
    ],
    benefits: [
      {
        title: "End-to-End Production",
        detail:
          "Concept development, on-location filming, sound capture, editing, and mastering handled seamlessly.",
      },
      {
        title: "Audience-Ready Formats",
        detail:
          "Exports tailored for websites, presentations, widescreen displays, and digital channels.",
      },
      {
        title: "Story-Led Direction",
        detail:
          "Every edit is structured to hold attention and communicate your message with clarity.",
      },
    ],
    galleryFilter: "Events & Location",
    media: SITE_MEDIA.serviceVideography,
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    shortTitle: "Graphic Design",
    discipline: "Design & Identity",
    tagline:
      "Refined visual communication across brand collateral and digital touchpoints.",
    summary:
      "Strategic graphic design for logos, corporate stationery, brochures, marketing collateral, invitations, and campaign artwork.",
    description: [
      "Strong graphic design brings clarity, hierarchy, and authority to everything your organisation publishes. Our design studio crafts clean, distinctive layouts rooted in typography, proportion, and brand coherence.",
      "Working closely alongside our photography and video direction, our designers ensure every visual asset reinforces a unified, credible brand presence across digital and physical media.",
    ],
    deliverables: [
      "Logos & Visual Identity Assets",
      "Business Cards & Corporate Stationery",
      "Brochures, Flyers & Company Profiles",
      "Event Programmes & Bespoke Invitations",
      "Campaign & Digital Marketing Graphics",
    ],
    benefits: [
      {
        title: "Cohesive Brand Language",
        detail:
          "Every graphic, brochure, and digital asset reinforces a unified, credible visual identity.",
      },
      {
        title: "Production-Ready Precision",
        detail:
          "Artwork is delivered in clean, accurate formats ready for both digital publishing and commercial print.",
      },
      {
        title: "Clarity Over Clutter",
        detail:
          "Structured editorial layouts ensure your audience grasps key messages immediately.",
      },
    ],
    galleryFilter: "Commercial & Lifestyle",
    media: SITE_MEDIA.serviceGraphicDesign,
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export const SERVICE_NAMES = SERVICES.map((s) => s.title);
