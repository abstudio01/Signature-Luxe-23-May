"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1920&q=85"
          alt="Luxury event styling by Signature Luxe Creations — breathtaking balloon installations and premium event decor"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Layered Ivory/Blush Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-ivory/75 via-white/30 to-cream/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-ivory/80 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="h-px w-12 bg-dusty-rose/60" />
          <span className="font-body text-[0.62rem] tracking-[0.35em] uppercase text-dusty-rose">
            Luxury Event Styling &amp; Balloon Installations
          </span>
          <div className="h-px w-12 bg-dusty-rose/60" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-charcoal mb-8 leading-[1.08]"
          style={{
            fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            fontWeight: 300,
            fontSize: "clamp(3rem, 8vw, 7rem)",
          }}
        >
          Luxury Event Styling<br />
          <em style={{ color: "#C58D84", fontStyle: "italic" }}>That Leaves</em>
          <br />
          Lasting Impressions
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75 }}
          className="font-body text-base md:text-lg text-warm-gray max-w-lg mx-auto mb-12 leading-relaxed"
        >
          Bespoke balloon installations and event styling crafted with elegance, creativity, and precision.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={() => scrollTo("#contact")}
            className="font-body text-[0.65rem] tracking-[0.25em] uppercase bg-dusty-rose text-white px-12 py-4 hover:bg-blush transition-colors duration-400 min-w-[200px]"
          >
            Book Your Event
          </button>
          <button
            onClick={() => scrollTo("#portfolio")}
            className="font-body text-[0.65rem] tracking-[0.25em] uppercase border border-charcoal/35 text-charcoal px-12 py-4 hover:border-dusty-rose hover:text-dusty-rose transition-all duration-400 min-w-[200px]"
          >
            View Portfolio
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-body text-[0.55rem] tracking-[0.4em] uppercase text-warm-gray/60">Scroll</span>
        <motion.div
          animate={{ scaleY: [0.4, 1, 0.4] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-dusty-rose/60 to-transparent origin-top"
        />
      </motion.div>
    </section>
  );
}
