import { PHONE, PHONE_HREF } from "@/lib/constants";

export default function TopBar() {
  return (
    <div className="w-full bg-brand-coral py-2 sm:py-2.5 text-center px-4">
      <p className="font-heading font-bold text-white tracking-wide">
        <span className="hidden sm:inline text-sm uppercase tracking-[0.15em]">
          24/7 Emergency Board-Up &amp; Commercial Glass &mdash; Call Now:{" "}
        </span>
        <span className="sm:hidden text-xs">
          24/7 Emergency &mdash;{" "}
        </span>
        <a href={PHONE_HREF} className="underline underline-offset-2 decoration-2 hover:text-yellow-200 transition-colors text-xs sm:text-sm">
          {PHONE}
        </a>
      </p>
    </div>
  );
}
