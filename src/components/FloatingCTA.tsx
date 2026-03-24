"use client";

import { useEffect, useState } from "react";
import { PHONE, PHONE_HREF } from "@/lib/constants";

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={PHONE_HREF}
      aria-label={`Call ${PHONE}`}
      className={`fixed z-50 flex items-center gap-2 rounded-full bg-brand-coral text-white font-heading font-bold shadow-2xl shadow-red-900/40 transition-all duration-500 active:scale-95 hover:bg-brand-red-dark
        bottom-4 right-4 px-4 py-3 text-sm
        sm:bottom-6 sm:right-6 sm:px-6 sm:py-4 sm:text-sm
        ${visible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0 pointer-events-none"}
      `}
      style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom, 12px))" }}
    >
      <span className="animate-phone-ring text-base sm:text-lg">&#9742;</span>
      <span className="hidden sm:inline tracking-wide uppercase">Emergency: {PHONE}</span>
      <span className="sm:hidden tracking-wide uppercase">Call Now</span>
    </a>
  );
}
