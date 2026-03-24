export default function ServiceCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="group relative bg-brand-dark-card rounded-2xl p-7 border border-white/5 transition-all duration-300 hover:-translate-y-2 hover:border-brand-gold/20 hover:shadow-2xl hover:shadow-brand-gold/5">
      <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-gold/10 text-2xl group-hover:bg-brand-gold/20 group-hover:scale-110 transition-all duration-300">
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-heading font-bold text-white">{title}</h3>
      <p className="text-sm leading-relaxed text-gray-400 font-body">{description}</p>
    </div>
  );
}
