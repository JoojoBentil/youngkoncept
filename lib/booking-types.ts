export type BookingServiceSlug =
  | "photography"
  | "videography"
  | "graphic-design";

export type PreferredContactMethod = "Email" | "Phone" | "WhatsApp";

export const BOOKING_STATUSES = [
  "New Enquiry",
  "Under Review",
  "Consultation Required",
  "Quotation Preparation",
  "Quotation Sent",
  "Awaiting Client Approval",
  "Approved",
  "Confirmed",
  "In Progress",
  "Completed",
  "Cancelled",
] as const;

export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const PHOTOGRAPHY_TYPES = [
  "Wedding",
  "Portrait",
  "Family",
  "Corporate",
  "Fashion",
  "Product",
  "Event",
  "Other",
] as const;

export const VIDEO_TYPES = [
  "Wedding",
  "Event",
  "Corporate",
  "Promotional",
  "Music Video",
  "Documentary",
  "Social Media Content",
  "Other",
] as const;

export const DESIGN_TYPES = [
  "Logo Design",
  "Brand Identity",
  "Flyer / Poster",
  "Brochure",
  "Business Card",
  "Social Media Design",
  "Packaging Design",
  "Other",
] as const;

export const PREFERRED_CONTACT_METHODS: readonly PreferredContactMethod[] = [
  "Email",
  "Phone",
  "WhatsApp",
];

export const PHOTOGRAPHY_DURATION_OPTIONS = [
  "1 – 2 Hours",
  "Half Day (3 – 4 Hours)",
  "Full Day (6 – 8 Hours)",
  "Multi-Day Coverage",
  "To Be Discussed",
] as const;

export const VIDEO_DURATION_OPTIONS = [
  "Under 1 Minute (Short / Reel)",
  "1 – 3 Minutes (Highlight / Promo)",
  "3 – 5 Minutes (Brand / Music Video)",
  "5 – 15 Minutes (Corporate / Mini-Doc)",
  "15+ Minutes (Full Event / Documentary)",
  "To Be Discussed",
] as const;

export const ESTIMATED_BUDGET_OPTIONS = [
  "Under £500",
  "£500 – £1,000",
  "£1,000 – £2,500",
  "£2,500 – £5,000",
  "£5,000+",
  "To Be Discussed",
] as const;

export interface BookingServiceCardConfig {
  slug: BookingServiceSlug;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  highlights: string[];
}

export const BOOKING_SERVICES: readonly BookingServiceCardConfig[] = [
  {
    slug: "photography",
    title: "Photography",
    description:
      "Professional photography for personal, corporate and special occasions.",
    imageSrc: "/images/photography/service-photography.jpg",
    imageAlt: "Studio editorial photography by Young Koncept",
    highlights: ["Weddings & Events", "Portraits & Fashion", "Corporate & Product"],
  },
  {
    slug: "videography",
    title: "Videography",
    description:
      "Professional video production, storytelling and visual content.",
    imageSrc: "/images/portfolio/golden-hour-event-coverage.jpg",
    imageAlt: "Cinematic outdoor video production by Young Koncept",
    highlights: ["Brand & Corporate Films", "Event & Wedding Cinema", "Social & Promo Content"],
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    description:
      "Creative branding, visual identity and professional design solutions.",
    imageSrc: "/images/portfolio/culinary-brand-shoot.jpg",
    imageAlt: "Brand identity and graphic design showcase by Young Koncept",
    highlights: ["Logos & Brand Identity", "Print & Packaging", "Digital Campaigns"],
  },
] as const;

export function getBookingServiceTitle(slug: BookingServiceSlug): string {
  const match = BOOKING_SERVICES.find((s) => s.slug === slug);
  return match ? match.title : slug;
}

export function normalizeServiceSlug(raw: string | null | undefined): BookingServiceSlug | "" {
  if (!raw) return "";
  const cleaned = raw.trim().toLowerCase().replace(/\s+/g, "-");
  if (cleaned === "photography") return "photography";
  if (cleaned === "videography") return "videography";
  if (cleaned === "graphic-design" || cleaned === "graphicdesign") {
    return "graphic-design";
  }
  return "";
}

export interface CustomerInfo {
  fullName: string;
  email: string;
  phone: string;
  companyOrganisation: string;
  preferredContactMethod: PreferredContactMethod;
  country: string;
  city: string;
}

export interface PhotographyRequirements {
  photographyType: string;
  preferredDate: string;
  alternativeDate: string;
  preferredStartTime: string;
  location: string;
  estimatedDuration: string;
  numberOfPeople: string;
  requirements: string;
  estimatedBudget: string;
  additionalNotes: string;
}

export interface VideographyRequirements {
  videoType: string;
  preferredDate: string;
  alternativeDate: string;
  location: string;
  expectedVideoDuration: string;
  requirements: string;
  estimatedBudget: string;
  additionalNotes: string;
}

export interface GraphicDesignRequirements {
  designType: string;
  projectDescription: string;
  preferredDeliveryDate: string;
  numberOfDesignItems: string;
  hasExistingBrandIdentity: "Yes" | "No" | "";
  hasReferenceImages: "Yes" | "No" | "";
  estimatedBudget: string;
  additionalNotes: string;
}

export type ServiceRequirements =
  | PhotographyRequirements
  | VideographyRequirements
  | GraphicDesignRequirements;

export interface BookingAttachmentMeta {
  fileName: string;
  mimeType: string;
  sizeBytes: number;
}

export interface BookingSubmissionPayload {
  service: BookingServiceSlug;
  customer: CustomerInfo;
  requirements: ServiceRequirements;
  confirmAccuracy: boolean;
  acceptPrivacy: boolean;
  submissionToken: string;
  companyWebsite?: string; // honeypot
  formLoadedAt?: number;
}

export interface BookingRecord {
  id: string;
  bookingReference: string;
  service: BookingServiceSlug;
  serviceLabel: string;
  status: BookingStatus;
  fullName: string;
  email: string;
  phone: string;
  companyOrganisation: string;
  preferredContactMethod: PreferredContactMethod;
  country: string;
  city: string;
  preferredDate: string;
  location: string;
  estimatedBudget: string;
  requirements: Record<string, string>;
  attachmentName: string | null;
  attachmentMime: string | null;
  attachmentSize: number | null;
  hasAttachment: boolean;
  // Admin-only workflow fields (never exposed to public APIs or customer emails)
  assignedTeamMember: string;
  consultationDate: string;
  quotedAmount: string;
  quotationNotes: string;
  internalNotes: string;
  lastContactDate: string;
  customerEmailSent: boolean;
  adminEmailSent: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BookingAdminUpdatePayload {
  status?: BookingStatus;
  fullName?: string;
  email?: string;
  phone?: string;
  companyOrganisation?: string;
  preferredContactMethod?: PreferredContactMethod;
  country?: string;
  city?: string;
  preferredDate?: string;
  location?: string;
  estimatedBudget?: string;
  assignedTeamMember?: string;
  consultationDate?: string;
  quotedAmount?: string;
  quotationNotes?: string;
  internalNotes?: string;
  lastContactDate?: string;
}

export const ALLOWED_ATTACHMENT_MIME_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

export const ALLOWED_ATTACHMENT_EXTENSIONS = [
  ".pdf",
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".doc",
  ".docx",
];

export const MAX_ATTACHMENT_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
