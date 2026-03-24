"use client";

import { FAQS } from "@/lib/constants";
import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {FAQS.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div
            key={i}
            className={`rounded-2xl border transition-all duration-300 ${
              isOpen
                ? "bg-brand-dark-3 border-brand-gold/20 shadow-lg shadow-brand-gold/5"
                : "bg-brand-dark-card border-white/5 hover:border-white/10"
            }`}
          >
            <button
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="flex w-full items-center justify-between px-4 sm:px-6 py-4 sm:py-5 text-left min-h-[48px]"
            >
              <span className="font-heading font-bold text-white text-[0.85rem] sm:text-[0.95rem] pr-3 sm:pr-4">
                {item.q}
              </span>
              <span
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isOpen ? "bg-brand-gold text-brand-dark rotate-45" : "bg-white/5 text-gray-400"
                }`}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
              </span>
            </button>
            <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <p className="px-4 sm:px-6 pb-5 sm:pb-6 text-gray-400 font-body leading-relaxed text-[0.85rem] sm:text-[0.92rem]">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
