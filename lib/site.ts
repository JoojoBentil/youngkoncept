export const SITE_CONFIG = {
  name: "YOUNG KONCEPT",
  shortName: "YOUNG®",
  tagline: "CREATIVITY · QUALITY · EXCELLENCE",
  domain: "https://www.youngkoncept.com",
  displayDomain: "www.youngkoncept.com",
  email: "youngkoncept@gmail.com",
  phones: [
    { display: "+233 247 852 210", href: "tel:+233247852210", primary: true },
    { display: "+233 508 316 156", href: "tel:+233508316156", primary: false },
  ],
  whatsappNumber: "233247852210",
  whatsappUrl: "https://wa.me/233247852210",
  location: {
    line1: "2nd Floor, Nungua Beach Road (Cold Store)",
    line2: "Near Zion Prayer Ministry, Accra, Ghana",
    full: "2nd Floor, Nungua Beach Road (Cold Store), Near Zion Prayer Ministry, Accra, Ghana.",
    city: "Accra",
    country: "Ghana",
  },
  socials: [
    {
      name: "WhatsApp",
      href: "https://wa.me/233247852210",
      handle: "+233 247 852 210",
    },
    {
      name: "Instagram",
      href: "https://instagram.com/youngkoncept",
      handle: "@youngkoncept",
    },
    {
      name: "TikTok",
      href: "https://tiktok.com/@youngkoncept",
      handle: "@youngkoncept",
    },
  ],
  description:
    "Young Koncept is a creative agency in Accra, Ghana specialising in editorial and commercial photography, cinematic videography, and refined graphic design. CREATIVITY · QUALITY · EXCELLENCE.",
} as const;

export const MAIN_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Our Process", href: "/process" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Accessibility Statement", href: "/accessibility" },
] as const;
