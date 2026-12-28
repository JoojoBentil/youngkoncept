export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  service: string;
  quote: string;
  rating: number;
  initials: string;
  /** Optional portrait image under public/images/testimonials/ */
  avatarSrc?: string | null;
}

/**
 * Verified testimonials preserved from the existing Young Koncept website.
 * Add new verified client feedback here as projects are completed.
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "testimonial-1",
    name: "Akosua",
    role: "Bride",
    service: "Wedding Photography",
    quote:
      "YOUNG KONCEPT captured our wedding beautifully. Every moment was perfectly documented. The team was professional, creative, and made us feel completely comfortable. Our photographs are absolutely stunning.",
    rating: 5,
    initials: "A",
    avatarSrc: null,
  },
  {
    id: "testimonial-2",
    name: "Kwame",
    role: "Graduate",
    service: "Graduation Photography",
    quote:
      "I could not have asked for better graduation photographs. The attention to detail and the creative shots made my day even more special. I highly recommend YOUNG KONCEPT for any occasion.",
    rating: 5,
    initials: "K",
    avatarSrc: null,
  },
  {
    id: "testimonial-3",
    name: "Ama",
    role: "Fashion Influencer",
    service: "Editorial & Fashion Photography",
    quote:
      "Working with YOUNG KONCEPT has been an amazing experience. They understand fashion photography like no other. The portfolio shots are editorial quality — simply the best in London.",
    rating: 5,
    initials: "A",
    avatarSrc: null,
  },
];
