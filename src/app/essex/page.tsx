import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PHONE, PHONE_HREF } from "@/lib/constants";
import CTABanner from "@/components/CTABanner";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Emergency Board-Up & Glass Repair in Essex, MD | 24/7 Commercial Glass",
  description:
    "24/7 emergency board-up and glass repair for businesses in Essex, MD. Storefront damage, break-ins, vandalism — we respond fast. Call for immediate dispatch.",
};

export default function EssexPage() {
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
                Essex, MD
              </span>
            </h1>
            {/* Subtitle */}
            <p className="mt-6 sm:mt-8 text-base sm:text-lg text-gray-400 font-body leading-relaxed max-w-xl">
              Broken glass at your Essex business? Skip the runaround. We pick up
              the phone, send a crew, and get your property secured — no call
              centers, no middlemen.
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
              Emergency Board-Up for Essex Commercial Properties
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-center">
            <ScrollReveal variant="left">
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                Eastern Boulevard is the commercial backbone of Essex, and the
                businesses that line it — from Back River Neck Road up through
                the Middle River corridor — face the same reality every
                neighborhood commercial strip does: glass breaks, and it rarely
                happens during business hours.
              </p>
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                Our emergency board-up teams know these roads. We stage crews
                close to eastern Baltimore County so dispatch times stay short.
                When a convenience store on Eastern Boulevard takes a brick
                through the front window at midnight, we&apos;re not driving in
                from the other side of the metro — we&apos;re already nearby.
              </p>
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                Every truck rolls with plywood cut to standard commercial
                dimensions, power tools, and hardware to lock down any opening
                from a single door lite to a full storefront bay. We measure,
                cut on-site if needed, and fasten everything tight enough to
                withstand weather and keep opportunists out.
              </p>
            </ScrollReveal>
            <ScrollReveal variant="right">
              <Image
                src="/images/board-up-service-commercial-door.jpeg"
                alt="Emergency board-up service for commercial door in Essex"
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
              Storefront Glass Replacement Across Eastern Baltimore County
            </h2>
            <p className="text-gray-400 font-body leading-relaxed mb-5">
              Once the board-up is secure, the next step is permanent glass
              replacement. We handle the full scope — measuring, ordering,
              installing — so you deal with one company from start to finish.
              Essex businesses get straight answers on timelines and pricing
              because that&apos;s how we operate. No surprises on the invoice.
            </p>
            <p className="text-white font-body font-semibold mb-2">
              Essex commercial properties we work with regularly:
            </p>
            <ul className="space-y-3 my-5">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body">Shopping centers and strip malls along Eastern Boulevard</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body">Auto repair shops and service garages on Back River Neck Road</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body">Convenience stores and delis throughout Essex and Middle River</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body">Medical offices, urgent care clinics, and pharmacies</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body">Restaurants, carry-outs, and quick-service food businesses</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body">Check cashing, laundromats, and neighborhood retail</span>
              </li>
            </ul>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-center mt-8">
            <ScrollReveal variant="left">
              <Image
                src="/images/commercial-glass-replacement-progress.jpeg"
                alt="Commercial glass replacement in progress in Essex, MD"
                width={600}
                height={400}
                className="rounded-2xl shadow-2xl shadow-black/40 w-full h-auto"
              />
            </ScrollReveal>
            <ScrollReveal variant="right">
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                We source tempered glass, plate glass, insulated units, and
                commercial door lites from regional suppliers who stock what
                Essex storefronts actually use. That means faster turnaround —
                not weeks waiting on a special order that should have been
                standard.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="py-16 sm:py-20 md:py-24 bg-brand-dark-2">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <p className="text-xs sm:text-sm font-heading font-bold text-brand-gold uppercase tracking-[0.2em] mb-3">WHY CHOOSE US</p>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-heading font-extrabold text-white uppercase mb-5">
              Why Essex Businesses Choose Our Emergency Service
            </h2>
            <p className="text-gray-400 font-body leading-relaxed mb-5">
              Essex is a working-class community, and the business owners here
              value the same things their customers do: honest work at a fair
              price. We don&apos;t pad estimates, we don&apos;t upsell services
              you don&apos;t need, and we don&apos;t disappear after the
              board-up hoping you&apos;ll forget about the permanent fix.
            </p>
            <p className="text-gray-400 font-body leading-relaxed mb-5">
              When you call us, you talk to someone who can dispatch a crew. No
              call centers. No middlemen. No automated phone trees that loop you
              back to the beginning. One call, one crew, one invoice. That
              simplicity is why Essex shop owners keep our number saved.
            </p>
            <p className="text-gray-400 font-body leading-relaxed mb-5">
              We also handle all the paperwork side — insurance documentation,
              photo evidence of the damage, itemized receipts — so filing a claim
              is as painless as possible. You focus on reopening; we focus on
              the glass.
            </p>
            <p className="text-gray-400 font-body leading-relaxed">
              Learn more about all the services we offer on our{" "}
              <Link
                href="/"
                className="text-brand-gold font-heading font-semibold hover:text-brand-gold-light transition-colors"
              >
                Baltimore emergency board-up and glass repair
              </Link>{" "}
              homepage.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Essex Glass Emergency? We Respond Immediately."
        subtitle="Your Essex storefront won't sit exposed. Call us and a board-up crew heads your way — 24 hours a day, 7 days a week."
      />
    </>
  );
}
