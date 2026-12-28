"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import BrandLogo from "@/components/BrandLogo";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "@/components/Icons";
import { MAIN_NAV_LINKS, SITE_CONFIG } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-forest/95 backdrop-blur-md">
      <div className="container-agency flex h-20 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="YOUNG KONCEPT — Return to homepage"
          className="shrink-0 py-1 focus-visible:ring-offset-forest"
        >
          <BrandLogo variant="light" />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {MAIN_NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 focus-visible:ring-offset-forest ${
                  active
                    ? "text-white"
                    : "text-white/75 hover:text-leaf"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 bg-leaf"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin/bookings"
            aria-current={isActive("/admin") ? "page" : undefined}
            className={`px-3 py-2 text-sm font-medium transition-colors duration-200 focus-visible:ring-offset-forest ${
              isActive("/admin")
                ? "text-leaf"
                : "text-white/75 hover:text-leaf"
            }`}
          >
            Admin
          </Link>
          <Link href="/book-now" className="btn-accent px-5 py-2.5 text-sm">
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 text-white transition-colors hover:border-emerald-brand hover:text-leaf focus-visible:ring-offset-forest lg:hidden"
        >
          {mobileOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-forest lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="container-agency flex flex-col py-5"
          >
            <ul className="space-y-1">
              {MAIN_NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-sm px-3 py-3 text-base font-medium transition-colors focus-visible:ring-offset-forest ${
                        active
                          ? "border-l-2 border-emerald-brand bg-white/10 text-white"
                          : "text-white/80 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-5">
              <Link href="/book-now" className="btn-accent w-full justify-center">
                Book Now
              </Link>
              <Link
                href="/quote"
                className="btn-outline-light w-full justify-center"
              >
                Request a Quote
              </Link>
              <Link
                href="/admin/bookings"
                className="btn-outline-light w-full justify-center"
              >
                Admin Dashboard
              </Link>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light w-full justify-center"
              >
                <WhatsAppIcon className="h-4 w-4 text-leaf" />
                Chat on WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
