import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PHONE, PHONE_HREF } from "@/lib/constants";
import CTABanner from "@/components/CTABanner";
import Gallery from "@/components/Gallery";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Emergency Board-Up & Glass Repair in Owings Mills, MD",
  description:
    "Emergency board-up and storefront glass repair in Owings Mills, MD. Fast dispatch for commercial glass damage, break-ins, and vandalism. Call for 24/7 service.",
};

const galleryImages = [
  {
    src: "/images/retail-double-door-glass-repair.jpeg",
    alt: "Retail double door glass repair in Owings Mills",
    caption: "Double-door glass replacement at an Owings Mills retail center",
  },
  {
    src: "/images/commercial-door-glass-installed.jpeg",
    alt: "Commercial door glass installed for Owings Mills business",
    caption: "New commercial door glass installed and sealed",
  },
  {
    src: "/images/commercial-exit-door-glass.jpeg",
    alt: "Commercial exit door glass replacement",
    caption: "Exit door glass replacement for a commercial property",
  },
];

export default function OwingsMillsPage() {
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
                Owings Mills, MD
              </span>
            </h1>
            {/* Subtitle */}
            <p className="mt-6 sm:mt-8 text-base sm:text-lg text-gray-400 font-body leading-relaxed max-w-xl">
              Managing commercial properties in Owings Mills means glass
              emergencies at the worst possible times. One call to us handles
              everything — no juggling multiple vendors.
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
              Emergency Board-Up Service for Owings Mills Businesses
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-center">
            <ScrollReveal variant="left">
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                Owings Mills has grown into one of Baltimore County&apos;s most
                active commercial hubs. From the retail and dining options at
                Owings Mills Town Center to the corporate office parks along
                Painters Mill Road and Red Run Boulevard, there is a dense
                concentration of glass-fronted commercial property — and all of
                it is vulnerable to break-ins, vandalism, and storm damage.
              </p>
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                Property managers overseeing multi-tenant buildings along
                Reisterstown Road or near the Metro station know the drill: a
                tenant calls at 11 PM reporting shattered glass, and suddenly
                you need a board-up crew, a glass replacement quote, and
                someone to coordinate with building security — all before
                morning.
              </p>
              <p className="text-gray-400 font-body leading-relaxed">
                That&apos;s exactly the situation we built our service around.
                One phone call reaches a live dispatcher who sends a crew with
                everything needed to secure the opening. No juggling multiple
                vendors, no waiting until Monday, no hoping the handyman can
                figure it out. We handle board-ups for single storefronts and
                multi-unit commercial buildings alike across the entire Owings
                Mills area.
              </p>
            </ScrollReveal>
            <ScrollReveal variant="right">
              <Image
                src="/images/commercial-glass-door-service.jpeg"
                alt="Commercial glass door service in Owings Mills, MD"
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
            <p className="text-xs sm:text-sm font-heading font-bold text-brand-gold uppercase tracking-[0.2em] mb-3">PROPERTIES WE SERVE</p>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-heading font-extrabold text-white uppercase mb-5">
              Commercial Properties We Serve in Owings Mills
            </h2>
            <p className="text-gray-400 font-body leading-relaxed mb-5">
              The Owings Mills commercial landscape is diverse, and our glass
              services cover all of it. Whether it&apos;s a single broken pane at
              a Lyons Mill Road medical clinic or a multi-door replacement at a
              Reisterstown Road retail strip, we bring the same level of
              preparation and professionalism.
            </p>
            <ul className="space-y-3 my-5">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body">Corporate office parks and professional buildings along Painters Mill Road</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body">Retail centers at Owings Mills Town Center and surrounding plazas</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body">Restaurants, fast-casual dining, and food service businesses</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body">Medical clinics, dental offices, and outpatient facilities</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body">Banks and financial service branches along Reisterstown Road</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body">Multi-tenant commercial buildings near the Metro station</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-brand-gold/10 flex items-center justify-center mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                </span>
                <span className="text-gray-400 font-body">Standalone retail and service businesses on Red Run Boulevard and Lyons Mill Road</span>
              </li>
            </ul>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-center mt-8">
            <ScrollReveal variant="left">
              <Image
                src="/images/storefront-glass-doors-night-repair.jpeg"
                alt="Storefront glass doors repaired at night in Owings Mills"
                width={600}
                height={400}
                className="rounded-2xl shadow-2xl shadow-black/40 w-full h-auto"
              />
            </ScrollReveal>
            <ScrollReveal variant="right">
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                Each property type has its own glass specifications —
                tempered safety glass in doors and sidelights, insulated
                units in energy-efficient office buildings, heavy plate glass
                in older retail fronts. We source the right product for each
                application and keep common sizes in stock to minimize
                turnaround time for Owings Mills properties.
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
              Why Owings Mills Property Managers Rely on Our Team
            </h2>
            <p className="text-gray-400 font-body leading-relaxed mb-5">
              Property managers in Owings Mills juggle dozens of responsibilities
              across multiple tenants and buildings. A glass emergency shouldn&apos;t
              require three phone calls to three different companies. When you call
              us, one team handles the board-up, the glass replacement, the debris
              cleanup, and the documentation — all on a single invoice.
            </p>
            <p className="text-gray-400 font-body leading-relaxed mb-5">
              We provide detailed photo documentation of the damage before and
              after the repair, itemized invoices formatted for insurance
              submissions, and direct communication with on-site building
              management. For property managers handling a portfolio of Owings
              Mills commercial spaces, that streamlined process saves hours of
              coordination on every incident.
            </p>
            <p className="text-gray-400 font-body leading-relaxed mb-5">
              Our crews work cleanly and efficiently. We respect tenant operations,
              minimize disruption during business hours when possible, and leave
              every job site spotless. That attention to detail is why property
              management companies across northwest Baltimore County keep us as
              their first-call glass vendor.
            </p>
            <p className="text-gray-400 font-body leading-relaxed">
              Explore our full service offerings on the{" "}
              <Link
                href="/"
                className="text-brand-gold font-heading font-semibold hover:text-brand-gold-light transition-colors"
              >
                Baltimore emergency board-up and storefront glass repair
              </Link>{" "}
              homepage.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 sm:py-20 md:py-24 bg-brand-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <p className="text-xs sm:text-sm font-heading font-bold text-brand-gold uppercase tracking-[0.2em] mb-3">Recent Work</p>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-heading font-extrabold text-white uppercase mb-10">
              Commercial Glass Work in Owings Mills
            </h2>
          </ScrollReveal>
          <Gallery images={galleryImages} />
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title="Owings Mills Property With Broken Glass? We're Standing By."
        subtitle="Property managers and business owners across Owings Mills trust us for fast, professional glass emergency response. One call — we handle the rest."
      />
    </>
  );
}
