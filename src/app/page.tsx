import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import Gallery from "@/components/Gallery";
import CTABanner from "@/components/CTABanner";
import FAQ from "@/components/FAQ";
import ScrollReveal from "@/components/ScrollReveal";
import {
  SERVICES,
  PHONE,
  PHONE_HREF,
  ALL_AREAS,
  CITIES,
  FAQS,
} from "@/lib/constants";
import {
  getLocalBusinessSchema,
  getServiceSchema,
  getFAQSchema,
} from "@/lib/schema";

export default function HomePage() {
  const localBusinessSchema = getLocalBusinessSchema();
  const serviceSchema = getServiceSchema();
  const faqSchema = getFAQSchema(FAQS);

  const cityNames: string[] = CITIES.map((c) => c.name);
  const citySlugMap = Object.fromEntries(CITIES.map((c) => [c.name, c.slug]));

  return (
    <>
      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* ===== HERO — split layout ===== */}
      <section className="relative bg-brand-dark overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center py-10 sm:py-16 lg:py-28">
            {/* Left — text */}
            <div className="order-2 lg:order-1">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 border border-brand-gold/30 rounded-full px-3 sm:px-5 py-1.5 sm:py-2 mb-5 sm:mb-8">
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-[10px] sm:text-sm font-heading font-bold text-brand-gold uppercase tracking-[0.08em] sm:tracking-[0.12em]">
                  <span className="hidden sm:inline">24/7 Emergency Board-Up &amp; Storefront Glass</span>
                  <span className="sm:hidden">24/7 Emergency Glass Service</span>
                </span>
              </div>

              {/* Big heading */}
              <h1 className="font-heading font-black uppercase leading-[0.95] tracking-tight">
                <span className="block text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white">
                  Commercial Glass Repair
                </span>
                <span className="block text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-brand-gold mt-1">
                  &amp; Storefront Glass
                </span>
                <span className="block text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white mt-1">
                  For Businesses
                </span>
              </h1>

              {/* Subtitle */}
              <p className="mt-5 sm:mt-8 text-sm sm:text-base md:text-lg text-gray-400 font-body leading-relaxed max-w-xl">
                Fast, professional emergency board-up and storefront glass repair across Baltimore, MD. Broken glass, vandalism, break-ins &mdash; we respond 24/7 and secure your property fast.
              </p>

              {/* CTAs */}
              <div className="mt-6 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 bg-brand-coral hover:bg-brand-red-dark text-white px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl text-sm sm:text-lg font-heading font-bold uppercase tracking-wider transition-all duration-300 shadow-lg shadow-red-900/30 hover:-translate-y-1 hover:shadow-xl animate-glow active:scale-[0.98]"
                >
                  <span className="animate-phone-ring text-lg sm:text-xl">&#9742;</span>
                  <span className="hidden sm:inline">Emergency: {PHONE}</span>
                  <span className="sm:hidden">Call {PHONE}</span>
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 border-2 border-white/20 text-white px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl text-sm sm:text-base font-heading font-semibold uppercase tracking-wider transition-all duration-300 hover:bg-white/5 hover:border-white/40 active:bg-white/10"
                >
                  Our Services
                </a>
              </div>
            </div>

            {/* Right — image */}
            <div className="order-1 lg:order-2 relative">
              <div className="relative rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl shadow-black/50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/storefront-door-open-sign.jpeg"
                  alt="Commercial storefront glass door repair in Baltimore"
                  className="w-full h-[220px] sm:h-[350px] lg:h-[520px] object-cover"
                />
                {/* Overlay CTA on image */}
                <a
                  href={PHONE_HREF}
                  className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 inline-flex items-center gap-1.5 sm:gap-2 bg-brand-coral/95 backdrop-blur-sm text-white px-3 py-2 sm:px-6 sm:py-3.5 rounded-full font-heading font-bold text-xs sm:text-base uppercase tracking-wider shadow-xl hover:bg-brand-red-dark transition-all duration-300 active:scale-95"
                >
                  <span className="hidden sm:inline">Emergency: {PHONE}</span>
                  <span className="sm:hidden">&#9742; {PHONE}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        {/* Bottom border accent */}
        <div className="h-[2px] bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent" />
      </section>

      {/* ===== URGENT INTRO ===== */}
      <section className="py-16 sm:py-20 md:py-24 bg-brand-dark-2">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="relative bg-brand-dark-3 border-l-4 border-brand-gold p-6 sm:p-8 rounded-r-2xl">
              <p className="text-base sm:text-lg text-gray-300 font-body leading-relaxed">
                <strong className="font-heading text-brand-gold">Your storefront is exposed right now?</strong>{" "}
                Every minute your business sits with a broken window is another minute of risk &mdash; theft, weather damage, liability.
                Call us and we dispatch a crew to your location within the hour.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center mt-12 sm:mt-16">
            <ScrollReveal variant="left">
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                We provide emergency board-up and storefront glass repair across all of Baltimore &mdash; from the shops along Pratt Street and the Inner Harbor to the restaurants in Canton and the retail strips of Federal Hill.
              </p>
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                Property managers, business owners, and retail operators across Baltimore City and Baltimore County trust us because we answer the phone at 2 AM, arrive within the hour, and get the job done right the first time.
              </p>
              <p className="text-gray-400 font-body leading-relaxed mb-5">
                Whether it&apos;s a smash-and-grab break-in, vandalism, storm damage, or an accidental impact, our technicians carry the materials and tools to secure your property on the spot.
              </p>
              <p className="text-xl font-heading font-extrabold text-white uppercase tracking-wide">
                One call. Fast dispatch. Property secured.
              </p>
            </ScrollReveal>
            <ScrollReveal variant="right">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/emergency-board-up-technician-baltimore.jpeg"
                alt="Emergency board-up technician securing a storefront in Baltimore"
                className="rounded-2xl shadow-2xl shadow-black/40 w-full"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section id="services" className="py-16 sm:py-20 md:py-24 bg-brand-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <p className="text-sm font-heading font-bold text-brand-gold uppercase tracking-[0.2em] mb-3">What We Do</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-black text-white uppercase mb-4">
              Emergency Glass Services
            </h2>
            <p className="text-gray-400 font-body max-w-2xl mb-12 sm:mb-16">
              From emergency board-ups to full commercial glass replacement, we handle every step so you can get back to business.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {SERVICES.map((service, i) => (
              <ScrollReveal key={i} delay={Math.min(i + 1, 5) as 1 | 2 | 3 | 4 | 5}>
                <ServiceCard icon={service.icon} title={service.title} description={service.description} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== GALLERY 1 ===== */}
      <section className="py-16 sm:py-20 md:py-24 bg-brand-dark-2">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <p className="text-sm font-heading font-bold text-brand-gold uppercase tracking-[0.2em] mb-3">Real Work</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-black text-white uppercase mb-8 sm:mb-12 lg:mb-16">
              Recent Emergency Jobs
            </h2>
          </ScrollReveal>
          <Gallery
            images={[
              { src: "/images/broken-storefront-glass-baltimore.jpeg", alt: "Shattered storefront glass at Baltimore retail store before emergency board-up", caption: "Shattered storefront glass — dispatched for board-up" },
              { src: "/images/board-up-measuring-plywood.jpeg", alt: "Technician measuring plywood for emergency board-up service", caption: "Measuring and cutting board material on site" },
              { src: "/images/commercial-glass-replacement-progress.jpeg", alt: "Commercial glass replacement in progress at retail store", caption: "Commercial glass replacement in progress" },
              { src: "/images/board-up-service-commercial-door.jpeg", alt: "Board-up completed on commercial door in Baltimore", caption: "Board-up completed — secured same night" },
              { src: "/images/emergency-glass-repair-night.jpeg", alt: "Emergency glass door repair at night in Baltimore", caption: "Late-night emergency glass door repair" },
              { src: "/images/storefront-window-repair-complete.jpeg", alt: "Completed storefront window repair in Baltimore", caption: "Storefront window — repair complete" },
            ]}
          />
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section id="why-us" className="py-16 sm:py-20 md:py-24 bg-brand-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <p className="text-sm font-heading font-bold text-brand-gold uppercase tracking-[0.2em] mb-3">Why Us</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-black text-white uppercase mb-8 sm:mb-12 lg:mb-16">
              Why Baltimore Calls Us First
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {[
              { icon: "⚡", title: "60-Min Response", desc: "Crews staged across Baltimore. We reach your property fast — day or night." },
              { icon: "🌙", title: "True 24/7 Service", desc: "Nights, weekends, holidays. A real person answers, a truck rolls out." },
              { icon: "🔧", title: "Experienced Crew", desc: "Board-ups and glass replacement every day. Clean work, done right." },
              { icon: "💲", title: "Honest Pricing", desc: "Clear quotes before we start. No hidden fees, no surprise charges." },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={Math.min(i + 1, 4) as 1 | 2 | 3 | 4}>
                <div className="group bg-brand-dark-card rounded-2xl text-center p-7 sm:p-8 border border-white/5 transition-all duration-300 hover:border-brand-gold/20 hover:-translate-y-1">
                  <div className="text-4xl mb-5 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                  <h3 className="text-base sm:text-lg font-heading font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-400 font-body leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="how-it-works" className="py-16 sm:py-20 md:py-24 bg-brand-dark-2">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <p className="text-sm font-heading font-bold text-brand-gold uppercase tracking-[0.2em] mb-3">Our Process</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-black text-white uppercase mb-8 sm:mb-12 lg:mb-16">
              How It Works
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: 1, title: "You Call Us", desc: "Call 24/7. A real person answers, gets your details, dispatches a crew." },
              { step: 2, title: "We Arrive Fast", desc: "Truck arrives within 60 minutes, stocked with board-up materials and glass." },
              { step: 3, title: "Board-Up & Secure", desc: "We secure every opening, clean up glass, make the property safe." },
              { step: 4, title: "Glass Replaced", desc: "Permanent glass installed — often within 24-48 hours of the board-up." },
            ].map((item) => (
              <ScrollReveal key={item.step} delay={item.step as 1 | 2 | 3 | 4}>
                <div className="text-center">
                  <div className="w-16 h-16 bg-brand-gold text-brand-dark rounded-2xl flex items-center justify-center text-2xl font-heading font-black mx-auto mb-5 shadow-lg shadow-brand-gold/20">
                    {item.step}
                  </div>
                  <h3 className="text-base sm:text-lg font-heading font-bold text-white mb-2 uppercase">{item.title}</h3>
                  <p className="text-sm text-gray-400 font-body leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <CTABanner
          title="Don't Leave Your Property Exposed"
          subtitle="Our crew is standing by right now. One phone call and we're on our way to secure your building."
        />
      </div>

      {/* ===== COMMERCIAL SITUATIONS ===== */}
      <section className="py-16 sm:py-20 md:py-24 bg-brand-dark-2">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <p className="text-sm font-heading font-bold text-brand-gold uppercase tracking-[0.2em] mb-3">Situations</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-black text-white uppercase mb-8 sm:mb-12 lg:mb-16">
              Emergencies We Handle
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">
            <ScrollReveal variant="left">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/storefront-entrance-glass-repair.jpeg"
                alt="Storefront entrance glass repair in Baltimore"
                className="rounded-2xl shadow-2xl shadow-black/40 w-full"
              />
            </ScrollReveal>
            <ScrollReveal variant="right">
              <ul className="space-y-5">
                {[
                  { title: "Break-ins & forced entry", desc: "Fells Point, Federal Hill, Canton, Downtown Baltimore" },
                  { title: "Vandalism & thrown objects", desc: "North Avenue, Eastern Blvd, commercial corridors" },
                  { title: "Vehicle impacts", desc: "Cars/trucks striking storefront glass and entrance doors" },
                  { title: "Storm & wind damage", desc: "High winds, debris, severe weather breaking glass" },
                  { title: "Accidental damage", desc: "Equipment strikes, delivery mishaps, construction impacts" },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-brand-gold/10 flex items-center justify-center mt-0.5">
                      <span className="w-2 h-2 rounded-full bg-brand-gold" />
                    </span>
                    <div>
                      <strong className="font-heading font-bold text-white">{item.title}</strong>
                      <span className="text-gray-400 font-body"> — {item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-lg font-heading font-extrabold text-white uppercase tracking-wide">
                We secure your property fast &amp; handle the full repair.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== GALLERY 2 ===== */}
      <section className="py-16 sm:py-20 md:py-24 bg-brand-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Gallery
            images={[
              { src: "/images/damaged-glass-panel-emergency.jpeg", alt: "Damaged glass panel requiring emergency replacement", caption: "Damaged glass — emergency replacement" },
              { src: "/images/commercial-door-glass-installed.jpeg", alt: "New commercial door glass installed", caption: "New commercial door glass installed" },
              { src: "/images/storefront-glass-doors-night-repair.jpeg", alt: "Storefront glass doors repaired at night", caption: "Night repair completed" },
            ]}
          />
        </div>
      </section>

      {/* ===== SERVICE AREA ===== */}
      <section id="service-area" className="py-16 sm:py-20 md:py-24 bg-brand-dark-2">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <p className="text-sm font-heading font-bold text-brand-gold uppercase tracking-[0.2em] mb-3">Coverage</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-black text-white uppercase mb-4">
              Service Areas
            </h2>
            <p className="text-gray-400 font-body max-w-2xl mb-12">
              Our trucks cover Baltimore City and all surrounding communities. If you&apos;re in the greater Baltimore area, we can reach you fast.
            </p>
          </ScrollReveal>
          <ScrollReveal>
            <div className="flex flex-wrap gap-3">
              {ALL_AREAS.map((area) =>
                cityNames.includes(area) ? (
                  <Link
                    key={area}
                    href={`/${citySlugMap[area]}`}
                    className="bg-brand-dark-card text-white px-5 py-2.5 rounded-full text-sm font-heading font-semibold border border-white/10 transition-all duration-200 hover:border-brand-gold/40 hover:text-brand-gold hover:-translate-y-0.5"
                  >
                    {area}
                  </Link>
                ) : (
                  <span
                    key={area}
                    className="bg-brand-dark-card text-gray-400 px-5 py-2.5 rounded-full text-sm font-heading font-semibold border border-white/5"
                  >
                    {area}
                  </span>
                )
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section id="faq" className="py-16 sm:py-20 md:py-24 bg-brand-dark-2">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <p className="text-sm font-heading font-bold text-brand-gold uppercase tracking-[0.2em] mb-3">FAQ</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-black text-white uppercase mb-8 sm:mb-12 lg:mb-16">
              Frequently Asked Questions
            </h2>
          </ScrollReveal>
          <ScrollReveal>
            <FAQ />
          </ScrollReveal>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="relative overflow-hidden bg-brand-coral py-16 sm:py-20 md:py-24 text-center text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-coral via-brand-red-dark to-brand-coral" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-black uppercase leading-tight">
              Broken Glass? Call Baltimore&apos;s Fastest Emergency Team.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-white/70 font-body max-w-2xl mx-auto">
              Don&apos;t leave your property exposed. Our crews are standing by 24/7 to secure your business tonight.
            </p>
            <a
              href={PHONE_HREF}
              className="mt-8 sm:mt-10 inline-flex items-center justify-center gap-2 bg-white text-brand-red-dark px-8 py-4 rounded-xl text-base sm:text-lg font-heading font-bold uppercase tracking-wider transition-all duration-300 shadow-xl hover:bg-gray-100 hover:-translate-y-1 hover:shadow-2xl"
            >
              <span className="text-xl">&#9742;</span>
              Call Now: {PHONE}
            </a>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
