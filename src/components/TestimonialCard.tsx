export default function TestimonialCard({
  text,
  author,
  role,
}: {
  text: string;
  author: string;
  role: string;
}) {
  return (
    <div className="group relative bg-brand-dark-card rounded-2xl p-7 border border-white/5 transition-all duration-300 hover:border-brand-gold/20 hover:-translate-y-1">
      <span className="absolute top-3 right-5 text-5xl font-serif text-brand-gold/10 leading-none select-none group-hover:text-brand-gold/20 transition-colors">
        &ldquo;
      </span>
      <div className="relative">
        <div className="flex gap-0.5 mb-4">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-4 h-4 text-brand-gold" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <p className="mb-5 text-gray-300 font-body leading-relaxed text-[0.95rem]">&ldquo;{text}&rdquo;</p>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-gold/20 flex items-center justify-center text-brand-gold font-heading font-bold text-sm">
            {author.charAt(0)}
          </div>
          <div>
            <p className="font-heading font-bold text-white text-sm">{author}</p>
            <p className="text-xs text-gray-500 font-body">{role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
