import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PHONE, PHONE_HREF } from "@/lib/constants";
import CTABanner from "@/components/CTABanner";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Emergency Board-Up & Storefront Glass Repair in Dundalk, MD",
  description:
    "Emergency board-up and storefront glass repair in Dundalk, MD. Break-in damage, shattered storefronts, vandalism — fast response to secure your property. Call 24/7.",
};

export default function DundalkPage() {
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
                Dundalk
              </span>
            </h1>
            {/* Subtitle */}
            <p className="mt-6 sm:mt-8 text-base sm:text-lg text-gray-400 font-body leading-relaxed max-w-xl">
              Dundalk business owners don&apos;t have time for excuses. When glass
              breaks, we show up — equipped, ready, and working until your
              property is locked down.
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
            <p className="text-xs sm:text-sm font-heading font-bold text-brand-gold uppercase tracking-[0.2em] mb-3">COMMERCIAL CORRIDOR</p>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-heading font-extrabold text-white uppercase mb-5">
              Board-Up and Glass Repair Built for Dundalk&apos;s Commercial Corridor
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-center">
            <ScrollReveal variant="left">
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                Dundalk Avenue and Holabird Avenue carry the commercial pulse of
                southeast Baltimore County. The storefronts lining these roads —
                barbershops, convenience stores, auto parts shops, restaurants,
                laundromats — are the businesses that keep the neighborhood
                running. When a smash-and-grab leaves one of these shops with a
                gaping hole where the front window used to be, every hour it
                stays open is an hour of lost merchandise, lost heat, and lost
                trust from the neighborhood.
              </p>
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                Our board-up crews are familiar with the commercial layouts
                common across Dundalk — from the older single-story retail
                buildings along Dundalk Avenue to the strip mall units clustered
                near Eastpoint Mall and Merritt Boulevard. We carry plywood
                sheets sized for the standard storefront openings found in this
                part of the county, and our crews arrive with enough material to
                handle multi-pane emergencies without a second trip.
              </p>
              <p className="text-gray-400 font-body leading-relaxed">
                Speed matters in this area. We prioritize Dundalk dispatches
                because we understand the stakes — exposed storefronts in
                high-traffic commercial zones attract further problems fast.
              </p>
            </ScrollReveal>
            <ScrollReveal variant="right">
              <Image
                src="/images/board-up-measuring-plywood.jpeg"
                alt="Measuring plywood for emergency board-up in Dundalk"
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
            <p className="text-xs sm:text-sm font-heading font-bold text-brand-gold uppercase tracking-[0.2em] mb-3">GLASS EMERGENCIES</p>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-heading font-extrabold text-white uppercase mb-5">
              Commercial Glass Emergencies We Handle in Dundalk
            </h2>
            <p className="text-gray-400 font-body leading-relaxed mb-5">
              Broken commercial glass in Dundalk comes from the same handful of
              causes, and we&apos;ve handled every one of them dozens of times
              over. Here&apos;s what drives most of our calls from the area:
            </p>
            <ul className="space-y-3 my-5">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body"><strong className="text-white">Break-ins and smash-and-grabs</strong> — the most common
                call we get from Dundalk storefronts, especially overnight</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body"><strong className="text-white">Vandalism</strong> — thrown objects, spray paint on glass
                that owners want replaced rather than cleaned, deliberate damage</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body"><strong className="text-white">Vehicle collisions</strong> — parking lot impacts into
                storefronts happen more often than people think along busy
                corridors like Holabird Avenue</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body"><strong className="text-white">Wear and thermal stress fractures</strong> — older glass
                in Dundalk&apos;s established commercial buildings sometimes cracks
                from temperature swings or settling frames</span>
              </li>
            </ul>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-center mt-8">
            <ScrollReveal variant="left">
              <Image
                src="/images/broken-storefront-glass-baltimore.jpeg"
                alt="Broken storefront glass in Dundalk requiring emergency repair"
                width={600}
                height={400}
                className="rounded-2xl shadow-2xl shadow-black/40 w-full h-auto"
              />
            </ScrollReveal>
            <ScrollReveal variant="right">
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                For each scenario, the process is the same: secure first,
                replace second. We board up the opening on the emergency call,
                then schedule the permanent glass installation at a time that
                works for your business. Most replacements in Dundalk are
                completed within 24 to 48 hours of the initial board-up.
              </p>
              <p className="text-gray-400 font-body leading-relaxed">
                We stock tempered glass, plate glass, and insulated units that
                fit the commercial door and window sizes most common in
                Dundalk&apos;s retail and industrial-adjacent buildings.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="py-16 sm:py-20 md:py-24 bg-brand-dark-2">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <p className="text-xs sm:text-sm font-heading font-bold text-brand-gold uppercase tracking-[0.2em] mb-3">TRUSTED SERVICE</p>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-heading font-extrabold text-white uppercase mb-5">
              Dundalk&apos;s Trusted Emergency Glass Team
            </h2>
            <p className="text-gray-400 font-body leading-relaxed mb-5">
              Reputation in Dundalk is earned on the job site, not on a website.
              We&apos;ve built ours by answering the phone at 3 AM, arriving when
              we said we would, and leaving the property secured and clean. No
              broken glass on the sidewalk, no half-finished board-ups, no
              callbacks needed.
            </p>
            <p className="text-gray-400 font-body leading-relaxed mb-5">
              Dundalk business owners talk to each other. The barbershop owner
              tells the restaurant next door, who tells the auto parts shop across
              the street. That word-of-mouth trust is something we take seriously,
              and we protect it by doing the job right the first time on every
              single call.
            </p>
            <p className="text-gray-400 font-body leading-relaxed">
              For a complete overview of our service area and capabilities, visit
              our{" "}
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
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Dundalk Business With Broken Glass? Call Now."
        subtitle="We'll have a board-up crew at your Dundalk storefront fast — fully equipped and ready to secure your property on the spot."
      />
    </>
  );
}
