import { PHONE, PHONE_HREF } from "@/lib/constants";
import ScrollReveal from "./ScrollReveal";

export default function CTABanner({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <ScrollReveal variant="scale">
      <section className="relative my-8 sm:my-12 overflow-hidden rounded-2xl sm:rounded-3xl bg-brand-dark-3 border border-white/5 py-10 sm:py-14 px-5 sm:px-10 text-center text-white">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-coral/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl" />
        <div className="relative z-10">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-heading font-black mb-3 uppercase">{title}</h2>
          <p className="text-sm sm:text-base text-gray-400 font-body mb-6 sm:mb-8 max-w-lg mx-auto">{subtitle}</p>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 bg-brand-coral hover:bg-brand-red-dark text-white px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl text-sm sm:text-lg font-heading font-bold uppercase tracking-wider transition-all duration-300 shadow-lg shadow-red-900/30 hover:-translate-y-1 hover:shadow-xl animate-glow active:scale-[0.98]"
          >
            <span className="text-lg sm:text-xl">&#9742;</span>
            Call {PHONE}
          </a>
        </div>
      </section>
    </ScrollReveal>
  );
}
