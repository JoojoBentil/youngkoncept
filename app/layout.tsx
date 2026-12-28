import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import CookieNotice from "@/components/CookieNotice";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { SITE_CONFIG } from "@/lib/site";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "YOUNG KONCEPT | Photography, Videography & Graphic Design in London",
    template: "%s | YOUNG KONCEPT",
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Young Koncept",
    "creative agency London",
    "photography London",
    "studio portraits London",
    "fashion photography London",
    "videography London",
    "graphic design London",
    "event photography London",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.name,
    title: "YOUNG KONCEPT | Photography, Videography & Graphic Design",
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "YOUNG KONCEPT | CREATIVITY · QUALITY · EXCELLENCE",
    description: SITE_CONFIG.description,
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_CONFIG.name,
  slogan: SITE_CONFIG.tagline,
  url: SITE_CONFIG.domain,
  email: SITE_CONFIG.email,
  telephone: SITE_CONFIG.phones.map((p) => p.display),
  address: {
    "@type": "PostalAddress",
    addressLocality: "London",
    addressCountry: "GB",
  },
  sameAs: [
    "https://instagram.com/youngkoncept",
    "https://tiktok.com/@youngkoncept",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${playfair.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col overflow-x-hidden bg-ivory text-charcoal antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Header />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />
        <CookieNotice />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </body>
    </html>
  );
}
