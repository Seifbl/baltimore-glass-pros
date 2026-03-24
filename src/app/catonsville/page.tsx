import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PHONE, PHONE_HREF } from "@/lib/constants";
import CTABanner from "@/components/CTABanner";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Emergency Board-Up & Storefront Glass Repair in Catonsville, MD",
  description:
    "Emergency board-up and storefront glass repair for Catonsville, MD businesses. Vandalism, break-ins, storm damage — fast response. Call now for 24/7 service.",
};

export default function CatonsvillePage() {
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
                Emergency Board-Up &amp; Storefront Glass Repair in
              </span>
              <span className="block text-[1.7rem] sm:text-4xl md:text-5xl lg:text-6xl text-brand-gold mt-1">
                Catonsville
              </span>
            </h1>
            {/* Subtitle */}
            <p className="mt-6 sm:mt-8 text-base sm:text-lg text-gray-400 font-body leading-relaxed max-w-xl">
              Catonsville storefronts reflect the character of the community. When
              glass damage threatens that, we move fast to protect your business
              and get you back to normal.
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
          <ScrollReveal>
            <p className="text-xs sm:text-sm font-heading font-bold text-brand-gold uppercase tracking-[0.2em] mb-3">EMERGENCY BOARD-UP</p>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-heading font-extrabold text-white uppercase mb-5">
              Catonsville&apos;s Go-To Emergency Board-Up Service
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-center">
            <ScrollReveal variant="left">
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                Frederick Road is the heart of Catonsville — a stretch of
                independent shops, family-owned restaurants, professional
                offices, and boutiques that give this community its identity. A
                broken storefront window along this corridor isn&apos;t just
                property damage; it disrupts the rhythm of a neighborhood that
                takes pride in its local businesses.
              </p>
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                Whether the damage happened on Frederick Road, near Rolling
                Road, along Edmondson Avenue, or out on the Route 40 commercial
                strip, our board-up crews reach Catonsville quickly. We
                understand that a shattered pane at a neighborhood caf&eacute; or a
                kicked-in glass door at a boutique feels personal to owners who
                have invested years building their presence here.
              </p>
              <p className="text-gray-400 font-body leading-relaxed">
                Our response is built around that urgency. We arrive with
                pre-cut plywood, commercial fasteners, and the tools to secure
                any opening — from a single door lite to a full-width display
                window — in a single visit.
              </p>
            </ScrollReveal>
            <ScrollReveal variant="right">
              <Image
                src="/images/emergency-glass-repair-night.jpeg"
                alt="Emergency glass repair at night in Catonsville, MD"
                width={600}
                height={400}
                className="rounded-2xl shadow-2xl shadow-black/40 w-full h-auto"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section 2 — Service Cards */}
      <section className="py-16 sm:py-20 md:py-24 bg-brand-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <p className="text-xs sm:text-sm font-heading font-bold text-brand-gold uppercase tracking-[0.2em] mb-3">OUR SERVICES</p>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-heading font-extrabold text-white uppercase mb-5">
              Storefront &amp; Commercial Glass Services for Catonsville
            </h2>
            <p className="text-gray-400 font-body leading-relaxed mb-8">
              From the initial emergency call to the final pane of glass set in
              place, we handle every step. Here&apos;s what Catonsville business
              owners get when they call us:
            </p>
          </ScrollReveal>
          <ScrollReveal>
            <div className="grid md:grid-cols-3 gap-6">
              {/* Card 1 */}
              <div className="group bg-brand-dark-card rounded-2xl p-7 border border-white/5 transition-all duration-300 hover:-translate-y-2 hover:border-brand-gold/20 hover:shadow-2xl hover:shadow-brand-gold/5">
                <div className="w-12 h-12 bg-brand-gold/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-brand-gold/20 group-hover:scale-110 transition-all duration-300">
                  <svg className="w-6 h-6 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-heading font-bold text-white mb-2">Immediate Board-Up</h3>
                <p className="text-gray-400 text-sm font-body leading-relaxed">
                  Fast-response crews secure your broken storefront with
                  commercial-grade plywood and hardware. We arrive ready to work
                  and don&apos;t leave until the opening is locked down tight.
                </p>
              </div>
              {/* Card 2 */}
              <div className="group bg-brand-dark-card rounded-2xl p-7 border border-white/5 transition-all duration-300 hover:-translate-y-2 hover:border-brand-gold/20 hover:shadow-2xl hover:shadow-brand-gold/5">
                <div className="w-12 h-12 bg-brand-gold/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-brand-gold/20 group-hover:scale-110 transition-all duration-300">
                  <svg className="w-6 h-6 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
                  </svg>
                </div>
                <h3 className="text-lg font-heading font-bold text-white mb-2">Storefront Glass Replacement</h3>
                <p className="text-gray-400 text-sm font-body leading-relaxed">
                  Tempered, plate, insulated, door lites, sidelights — we source
                  and install the exact glass your Catonsville storefront requires.
                  Most replacements happen within 24–48 hours.
                </p>
              </div>
              {/* Card 3 */}
              <div className="group bg-brand-dark-card rounded-2xl p-7 border border-white/5 transition-all duration-300 hover:-translate-y-2 hover:border-brand-gold/20 hover:shadow-2xl hover:shadow-brand-gold/5">
                <div className="w-12 h-12 bg-brand-gold/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-brand-gold/20 group-hover:scale-110 transition-all duration-300">
                  <svg className="w-6 h-6 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-heading font-bold text-white mb-2">Full Cleanup &amp; Restoration</h3>
                <p className="text-gray-400 text-sm font-body leading-relaxed">
                  Broken glass on the sidewalk is a liability and an eyesore. We
                  clean up every shard, remove debris, and leave your property
                  looking like the damage never happened.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 3 */}
      <section className="py-16 sm:py-20 md:py-24 bg-brand-dark-2">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <p className="text-xs sm:text-sm font-heading font-bold text-brand-gold uppercase tracking-[0.2em] mb-3">KEEPING YOU SECURE</p>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-heading font-extrabold text-white uppercase mb-5">
              Keeping Catonsville Storefronts Secure
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-center">
            <ScrollReveal variant="left">
              <Image
                src="/images/storefront-door-open-sign.jpeg"
                alt="Catonsville storefront with open sign after glass repair"
                width={600}
                height={400}
                className="rounded-2xl shadow-2xl shadow-black/40 w-full h-auto"
              />
            </ScrollReveal>
            <ScrollReveal variant="right">
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                The best compliment we get from Catonsville clients is simple:
                &quot;Call these guys — they actually show up.&quot; In an
                industry where missed appointments and vague timelines are
                common, that sentence carries weight.
              </p>
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                We show up because Catonsville&apos;s businesses deserve a glass
                company that matches their work ethic. The restaurant owner who
                opens at 6 AM needs the board-up done by 5. The boutique owner
                on Frederick Road needs the replacement glass installed before
                the weekend rush. We build our schedule around yours, not the
                other way around.
              </p>
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                Storm damage, vandalism, break-ins, accidental impacts — whatever
                put a hole in your glass, we handle it with the same urgency
                and professionalism. Every job gets a written quote, a clear
                timeline, and a crew that cleans up after themselves.
              </p>
              <p className="text-gray-400 font-body leading-relaxed">
                See our full range of services on the{" "}
                <Link
                  href="/"
                  className="text-brand-gold font-heading font-semibold hover:text-brand-gold-light transition-colors"
                >
                  Baltimore emergency board-up and glass repair
                </Link>{" "}
                main page.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Catonsville Glass Emergency? Don't Wait Until Morning."
        subtitle="Overnight damage gets worse by the hour. Call now and our crew secures your Catonsville storefront while you make your next move."
      />
    </>
  );
}
