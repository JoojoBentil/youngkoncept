export const SITE_CONFIG = {
  name: "YOUNG KONCEPT",
  shortName: "YOUNG®",
  tagline: "CREATIVITY · QUALITY · EXCELLENCE",
  domain: "https://www.youngkoncept.com",
  displayDomain: "www.youngkoncept.com",
  email: "youngkoncept@gmail.com",
  phones: [
    { display: "+44 7751 614692", href: "tel:+447751614692", primary: true },
    { display: "+44 7831 807404", href: "tel:+447831807404", primary: false },
  ],
  whatsappNumber: "447751614692",
  whatsappUrl: "https://wa.me/447751614692",
  location: {
    line1: "London",
    line2: "United Kingdom",
    full: "London",
    city: "London",
    country: "United Kingdom",
  },
  socials: [
    {
      name: "WhatsApp",
      href: "https://wa.me/447751614692",
      handle: "+44 7751 614692",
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
    "Young Koncept is a creative agency in London specialising in editorial and commercial photography, cinematic videography, and refined graphic design. CREATIVITY · QUALITY · EXCELLENCE.",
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
