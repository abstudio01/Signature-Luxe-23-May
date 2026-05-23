import Image from "next/image";
import { AtSign } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const feedImages = [
  {
    src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80",
    alt: "Luxury balloon installation",
  },
  {
    src: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=600&q=80",
    alt: "Elegant party decor",
  },
  {
    src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&q=80",
    alt: "Wedding reception styling",
  },
  {
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&q=80",
    alt: "Bridal shower celebration",
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    alt: "Baby shower decorations",
  },
  {
    src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80",
    alt: "Balloon arch installation",
  },
];

export default function InstagramFeed() {
  return (
    <section id="instagram" className="py-28 lg:py-36 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <AnimatedSection className="text-center mb-14">
          <span className="font-body text-[0.62rem] tracking-[0.35em] uppercase text-dusty-rose block mb-4">
            Follow Along
          </span>
          <h2
            className="text-charcoal leading-tight mb-4"
            style={{
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              fontWeight: 300,
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
            }}
          >
            Our Latest <em style={{ color: "#C58D84", fontStyle: "italic" }}>Creations</em>
          </h2>
          <div className="flex items-center justify-center gap-2 mt-2">
            <AtSign size={14} strokeWidth={1.5} className="text-dusty-rose" />
            <a
              href="https://instagram.com/signatureluxecreations"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-[0.65rem] tracking-[0.2em] uppercase text-warm-gray hover:text-dusty-rose transition-colors duration-300"
            >
              @signatureluxecreations
            </a>
          </div>
        </AnimatedSection>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4 mb-12">
          {feedImages.map((img, i) => (
            <AnimatedSection key={i} delay={i * 0.07}>
              <a
                href="https://instagram.com/signatureluxecreations"
                target="_blank"
                rel="noopener noreferrer"
                className="block group relative aspect-square overflow-hidden"
                aria-label={img.alt}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-108"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                />
                <div className="absolute inset-0 bg-dusty-rose/0 group-hover:bg-dusty-rose/30 transition-all duration-400 flex items-center justify-center">
                  <AtSign
                    size={20}
                    strokeWidth={1.5}
                    className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              </a>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection className="text-center">
          <a
            href="https://instagram.com/signatureluxecreations"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 font-body text-[0.65rem] tracking-[0.25em] uppercase border border-dusty-rose text-dusty-rose px-10 py-4 hover:bg-dusty-rose hover:text-white transition-all duration-300"
          >
            <AtSign size={14} strokeWidth={1.5} />
            Follow on Instagram
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
