"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { ZoomIn } from "lucide-react";

const categories = ["All", "Weddings", "Baby Showers", "Bridal Showers", "Birthdays", "Corporate", "Balloons"];

const portfolioItems = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80",
    full: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1600&q=90",
    alt: "Luxury balloon installation",
    category: "Balloons",
    title: "Ethereal Cloud Installation",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&q=80",
    full: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=1600&q=90",
    alt: "Elegant party styling",
    category: "Birthdays",
    title: "Blush Birthday Celebration",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80",
    full: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1600&q=90",
    alt: "Luxury wedding reception",
    category: "Weddings",
    title: "Grand Wedding Reception",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80",
    full: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1600&q=90",
    alt: "Romantic wedding styling",
    category: "Weddings",
    title: "Garden Wedding Ceremony",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80",
    full: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1600&q=90",
    alt: "Bridal shower celebration",
    category: "Bridal Showers",
    title: "Champagne Bridal Affair",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    full: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=90",
    alt: "Baby shower decor",
    category: "Baby Showers",
    title: "Soft Pink Baby Shower",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80",
    full: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1600&q=90",
    alt: "Corporate gala event",
    category: "Corporate",
    title: "Corporate Gala Evening",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80",
    full: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1600&q=90",
    alt: "Colorful balloon arch",
    category: "Balloons",
    title: "Rainbow Balloon Arch",
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1481681890079-8a57e3b29b0d?w=800&q=80",
    full: "https://images.unsplash.com/photo-1481681890079-8a57e3b29b0d?w=1600&q=90",
    alt: "Floral event styling",
    category: "Weddings",
    title: "Floral Romance Wedding",
  },
  {
    id: 10,
    src: "https://images.unsplash.com/photo-1478146059778-26028b07395a?w=800&q=80",
    full: "https://images.unsplash.com/photo-1478146059778-26028b07395a?w=1600&q=90",
    alt: "Elegant table setting",
    category: "Corporate",
    title: "Executive Dinner Event",
  },
  {
    id: 11,
    src: "https://images.unsplash.com/photo-1499393586449-2b9d8e9e05f0?w=800&q=80",
    full: "https://images.unsplash.com/photo-1499393586449-2b9d8e9e05f0?w=1600&q=90",
    alt: "Pastel balloon display",
    category: "Baby Showers",
    title: "Dreamy Pastel Shower",
  },
  {
    id: 12,
    src: "https://images.unsplash.com/photo-1431069201984-673aaac70cb3?w=800&q=80",
    full: "https://images.unsplash.com/photo-1431069201984-673aaac70cb3?w=1600&q=90",
    alt: "Luxurious birthday party",
    category: "Birthdays",
    title: "Luxe Birthday Gala",
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filtered =
    activeCategory === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  const slides = filtered.map((item) => ({ src: item.full, alt: item.alt }));

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section id="portfolio" className="py-28 lg:py-36 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <AnimatedSection className="text-center mb-14">
          <span className="font-body text-[0.62rem] tracking-[0.35em] uppercase text-dusty-rose block mb-4">
            Our Work
          </span>
          <h2
            className="text-charcoal leading-tight mb-6"
            style={{
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              fontWeight: 300,
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
            }}
          >
            A Portfolio of<br />
            <em style={{ color: "#C58D84", fontStyle: "italic" }}>Unforgettable Moments</em>
          </h2>
          <p className="font-body text-warm-gray text-base max-w-xl mx-auto leading-relaxed">
            Each event tells a unique story. Here are some of our favourite chapters.
          </p>
        </AnimatedSection>

        {/* Category Filter */}
        <AnimatedSection delay={0.1} className="flex flex-wrap gap-3 justify-center mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-body text-[0.6rem] tracking-[0.2em] uppercase px-5 py-2.5 transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-dusty-rose text-white"
                  : "bg-white text-charcoal/60 hover:text-dusty-rose border border-blush/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </AnimatedSection>

        {/* Masonry Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="masonry-grid"
          >
            {filtered.map((item, i) => (
              <div
                key={item.id}
                className="masonry-item group relative overflow-hidden cursor-pointer"
                onClick={() => openLightbox(i)}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                >
                  <div className="relative overflow-hidden">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={600}
                      height={0}
                      style={{ height: "auto", width: "100%" }}
                      className="block transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-all duration-500 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col items-center gap-3 text-white text-center px-4">
                        <ZoomIn size={24} strokeWidth={1.5} />
                        <span
                          className="text-lg leading-tight"
                          style={{
                            fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                            fontWeight: 400,
                          }}
                        >
                          {item.title}
                        </span>
                        <span className="font-body text-[0.58rem] tracking-[0.2em] uppercase text-white/70">
                          {item.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={slides}
        index={lightboxIndex}
        styles={{
          container: { backgroundColor: "rgba(30, 30, 30, 0.97)" },
        }}
      />
    </section>
  );
}
