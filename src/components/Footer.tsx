import Link from "next/link";
import { PHONE, PHONE_HREF, BUSINESS_NAME, CITIES } from "@/lib/constants";

const services = [
  "Emergency Board-Up",
  "Storefront Glass Repair",
  "Commercial Replacement",
  "Broken Glass Cleanup",
  "24/7 Emergency Service",
];

export default function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-heading text-xl font-black tracking-tight text-white mb-4">
              BALTIMORE<span className="text-brand-gold">GLASS</span>PROS
            </h3>
            <p className="text-sm leading-relaxed text-gray-500 font-body">
              Emergency board-up and storefront glass repair across Baltimore
              and surrounding areas. On call 24/7, 365 days a year.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-brand-gold mb-4 text-xs uppercase tracking-[0.2em]">Services</h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <Link href="/#services" className="text-sm font-body text-gray-500 transition-colors hover:text-white">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-brand-gold mb-4 text-xs uppercase tracking-[0.2em]">Service Areas</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/" className="text-sm font-body text-gray-500 transition-colors hover:text-white">Baltimore</Link>
              </li>
              {CITIES.map((city) => (
                <li key={city.slug}>
                  <Link href={`/${city.slug}`} className="text-sm font-body text-gray-500 transition-colors hover:text-white">
                    {city.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-brand-gold mb-4 text-xs uppercase tracking-[0.2em]">Emergency Line</h4>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 text-2xl font-heading font-black text-white hover:text-brand-gold transition-colors"
            >
              &#9742; {PHONE}
            </a>
            <p className="mt-3 text-sm text-gray-500 font-body">Available 24/7 for emergencies</p>
            <p className="text-sm text-gray-500 font-body">Baltimore, Maryland</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 py-6 pb-20 sm:pb-6 text-center">
        <p className="text-xs font-body text-gray-600">
          &copy; 2026 {BUSINESS_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
