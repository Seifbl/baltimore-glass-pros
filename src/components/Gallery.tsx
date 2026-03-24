import ScrollReveal from "./ScrollReveal";

export default function Gallery({
  images,
}: {
  images: { src: string; alt: string; caption: string }[];
}) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((img, i) => (
        <ScrollReveal key={i} variant="scale" delay={Math.min(i + 1, 5) as 1 | 2 | 3 | 4 | 5}>
          <div className="gallery-img rounded-2xl border border-white/5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img.src}
              alt={img.alt}
              className="h-56 sm:h-64 w-full object-cover"
              loading="lazy"
            />
          </div>
          <p className="mt-3 text-center text-sm font-body text-gray-500 italic">
            {img.caption}
          </p>
        </ScrollReveal>
      ))}
    </div>
  );
}
