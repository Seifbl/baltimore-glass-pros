"use client";

import { useState } from "react";
import Link from "next/link";
import { PHONE, PHONE_HREF, CITIES } from "@/lib/constants";

const defaultNav = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Service Areas", href: "#service-area" },
  { label: "FAQ", href: "#faq" },
];

export default function Header({ cityPage }: { cityPage?: boolean }) {
  const [open, setOpen] = useState(false);

  const cityNav = [
    { label: "Baltimore", href: "/" },
    ...CITIES.map((c) => ({ label: c.name, href: `/${c.slug}` })),
  ];
  const navLinks = cityPage ? cityNav : defaultNav;

  return (
    <header className="sticky top-0 z-50 bg-brand-dark/95 backdrop-blur-xl border-b border-white/5">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
        {/* Logo */}
        <Link href="/" className="font-heading text-base sm:text-xl md:text-2xl font-black tracking-tight shrink-0">
          <span className="text-white">BALTIMORE</span>
          <span className="text-brand-gold">GLASS</span>
          <span className="text-white">PROS</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-sm font-heading font-semibold text-gray-300 uppercase tracking-wider transition-colors hover:text-brand-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Desktop CTA */}
          <a
            href={PHONE_HREF}
            className="hidden md:inline-flex items-center gap-2 border-2 border-brand-gold text-brand-gold px-4 lg:px-5 py-2 lg:py-2.5 rounded-lg font-heading font-bold text-xs lg:text-sm uppercase tracking-wider transition-all duration-300 hover:bg-brand-gold hover:text-brand-dark"
          >
            Call {PHONE}
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden flex flex-col gap-1.5 p-2 -mr-2"
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${open ? "opacity-0 scale-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          open ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-brand-dark-2 border-t border-white/5 px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block px-4 py-3 text-sm font-heading font-semibold text-gray-300 uppercase tracking-wider rounded-lg transition-colors active:bg-white/10 hover:bg-white/5 hover:text-brand-gold"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={PHONE_HREF}
            className="flex items-center justify-center gap-2 mt-3 bg-brand-coral text-white px-4 py-3.5 rounded-xl font-heading font-bold text-sm uppercase tracking-wider active:bg-brand-red-dark"
          >
            <span>&#9742;</span> Call {PHONE}
          </a>
        </div>
      </div>
    </header>
  );
}
