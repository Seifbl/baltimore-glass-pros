import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PHONE, PHONE_HREF } from "@/lib/constants";
import CTABanner from "@/components/CTABanner";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Emergency Board-Up & Storefront Glass Repair in Towson, MD",
  description:
    "Emergency board-up and storefront glass repair in Towson, MD. Fast dispatch for break-ins, vandalism, and damaged commercial glass. Call now for 24/7 service.",
};

export default function TowsonPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-brand-dark overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16 lg:py-28">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 border border-brand-gold/30 rounded-full px-5 py-2 mb-8">
              <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs sm:text-sm font-heading font-bold text-brand-gold uppercase tracking-[0.12em]">
                <span className="hidden sm:inline">24/7 Emergency Board-Up &amp; Glass Repair</span>
                <span className="sm:hidden">24/7 Emergency Service</span>
              </span>
            </div>
            {/* H1 */}
            <h1 className="font-heading font-black uppercase leading-[0.95] tracking-tight">
              <span className="block text-[1.7rem] sm:text-4xl md:text-5xl lg:text-6xl text-white">
                Emergency Board-Up &amp; Glass Repair in
              </span>
              <span className="block text-[1.7rem] sm:text-4xl md:text-5xl lg:text-6xl text-brand-gold mt-1">
                Towson, MD
              </span>
            </h1>
            {/* Subtitle */}
            <p className="mt-6 sm:mt-8 text-base sm:text-lg text-gray-400 font-body leading-relaxed max-w-xl">
              Towson&apos;s busiest corridors demand fast action when glass breaks.
              Our crew is on standby around the clock to secure your storefront and
              restore your business to full operation.
            </p>
            {/* CTA */}
            <a
              href={PHONE_HREF}
              className="mt-8 sm:mt-10 inline-flex items-center justify-center gap-2 bg-brand-coral hover:bg-brand-red-dark text-white px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl text-sm sm:text-lg font-heading font-bold uppercase tracking-wider transition-all duration-300 shadow-lg shadow-red-900/30 hover:-translate-y-1 hover:shadow-xl active:scale-[0.98] animate-glow"
            >
              <span className="animate-phone-ring text-xl">&#9742;</span>
              Call Now: {PHONE}
            </a>
          </div>
        </div>
        <div className="h-[2px] bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent" />
      </section>

      {/* Section 1 */}
      <section className="py-16 sm:py-20 md:py-24 bg-brand-dark-2">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-center">
            <ScrollReveal variant="left">
              <p className="text-xs sm:text-sm font-heading font-bold text-brand-gold uppercase tracking-[0.2em] mb-3">EMERGENCY BOARD-UP</p>
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-heading font-extrabold text-white uppercase mb-5">
                Fast Emergency Board-Up Service for Towson Businesses
              </h2>
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                A shattered storefront along York Road or Towsontown Boulevard
                does more than let the weather in — it broadcasts vulnerability.
                Every minute a broken pane sits unaddressed, foot traffic sees an
                exposed business. That signal travels fast in a retail-dense area
                like Towson.
              </p>
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                We dispatch fully equipped board-up crews to locations across
                Towson, from the shops surrounding Towson Town Center to the
                professional offices along Joppa Road. Our trucks carry
                pre-cut plywood, commercial-grade fasteners, and everything
                needed to lock down your opening in a single trip. Most jobs in
                the Towson area see a crew on-site within an hour of the call.
              </p>
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                With Towson University bringing thousands of students into the
                neighborhood and heavy foot traffic along York Road seven days a
                week, your storefront glass is your first impression. A swift
                board-up keeps inventory safe, deters further trouble, and shows
                customers you&apos;re still open for business.
              </p>
            </ScrollReveal>
            <ScrollReveal variant="right">
              <Image
                src="/images/commercial-glass-door-repair.jpeg"
                alt="Commercial glass door repair in Towson, MD"
                width={600}
                height={400}
                className="rounded-2xl shadow-2xl shadow-black/40 w-full h-auto"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="py-16 sm:py-20 md:py-24 bg-brand-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <p className="text-xs sm:text-sm font-heading font-bold text-brand-gold uppercase tracking-[0.2em] mb-3">GLASS REPLACEMENT</p>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-heading font-extrabold text-white uppercase mb-5">
              Storefront Glass Repair and Replacement in Towson
            </h2>
            <p className="text-gray-400 font-body leading-relaxed mb-5">
              Towson&apos;s commercial landscape ranges from nationally recognized
              retailers to locally owned restaurants and medical practices. Each
              property type has different glass needs, and we handle all of them.
            </p>
            <p className="text-white font-body font-semibold mb-2">
              Property types we serve throughout Towson:
            </p>
            <ul className="space-y-3 my-5">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body">Retail storefronts along York Road and Towson Town Center</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body">Restaurants and caf&eacute;s in downtown Towson</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body">Medical and dental offices on Joppa Road and Kenilworth Drive</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body">Strip mall units across Towsontown Boulevard</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body">Banks, salons, and service businesses throughout the area</span>
              </li>
            </ul>
            <p className="text-gray-400 font-body leading-relaxed mb-5">
              We work with every commercial glass type you&apos;ll find in
              Towson: tempered safety glass, heavy plate glass, insulated units
              for energy-efficient storefronts, full-lite door glass, sidelights,
              and transom panels. If it&apos;s glass and it&apos;s broken, we
              replace it — usually same-day or next-day once the board-up is in
              place.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-center mt-10">
            <ScrollReveal variant="left">
              <Image
                src="/images/retail-store-glass-door-repair.jpeg"
                alt="Retail store glass door repair near Towson Town Center"
                width={600}
                height={400}
                className="rounded-2xl shadow-2xl shadow-black/40 w-full h-auto"
              />
            </ScrollReveal>
            <ScrollReveal variant="right">
              <h3 className="text-xl md:text-2xl font-heading font-bold text-white mb-3">
                Why Towson Business Owners Trust Our Team
              </h3>
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                Trust comes from showing up when it counts. When a break-in
                hits at 2 AM on Joppa Road, we answer the phone — not a
                voicemail box. Our technicians arrive with the materials to
                secure the opening immediately and the expertise to quote a
                permanent glass replacement on the spot.
              </p>
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                We handle insurance documentation, provide detailed invoices,
                and coordinate directly with property managers when needed.
                Towson business owners have enough to worry about after a
                break-in — chasing down a glass company shouldn&apos;t be one
                of them.
              </p>
              <p className="text-gray-400 font-body leading-relaxed">
                For full details about our services, visit our{" "}
                <Link
                  href="/"
                  className="text-brand-gold font-heading font-semibold hover:text-brand-gold-light transition-colors"
                >
                  Baltimore emergency board-up and storefront glass repair
                </Link>{" "}
                page.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Towson Glass Emergency? We're On Our Way."
        subtitle="One call gets a fully equipped crew dispatched to your Towson location — day or night."
      />
    </>
  );
}
