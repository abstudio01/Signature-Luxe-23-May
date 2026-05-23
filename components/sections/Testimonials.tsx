"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Bride",
    event: "Wedding — March 2024",
    quote:
      "Signature Luxe Creations completely transformed our wedding venue into something out of a fairytale. Every single detail was perfection — I cried when I walked in. Our guests are still talking about it months later.",
    rating: 5,
  },
  {
    id: 2,
    name: "Jessica & Tom Hartley",
    role: "Parents",
    event: "Baby Shower — January 2024",
    quote:
      "We couldn't have imagined anything more beautiful for our daughter's baby shower. The balloon installation was absolutely stunning and every photo looked like it belonged in a magazine. Worth every cent.",
    rating: 5,
  },
  {
    id: 3,
    name: "Amanda Chen",
    role: "Maid of Honour",
    event: "Bridal Shower — November 2023",
    quote:
      "I planned my best friend's bridal shower with Signature Luxe and they made the whole process so easy and enjoyable. The end result was more beautiful than anything I could have envisioned on my own.",
    rating: 5,
  },
  {
    id: 4,
    name: "Priya Sharma",
    role: "Event Manager",
    event: "Corporate Gala — October 2023",
    quote:
      "Our annual gala looked incredible thanks to the team at Signature Luxe. Professional, creative, and incredibly talented. We received so many compliments from our guests and partners. Booking them again for next year.",
    rating: 5,
  },
  {
    id: 5,
    name: "Melissa Thornton",
    role: "Mother",
    event: "First Birthday — August 2023",
    quote:
      "My daughter's first birthday was pure magic — the colours, the balloon arch, the styling was all breathtaking. I wanted to capture every moment. Thank you for making her day so incredibly special.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-28 lg:py-36 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <AnimatedSection className="text-center mb-20">
          <span className="font-body text-[0.62rem] tracking-[0.35em] uppercase text-dusty-rose block mb-4">
            Client Love
          </span>
          <h2
            className="text-charcoal leading-tight"
            style={{
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              fontWeight: 300,
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
            }}
          >
            Words From Our<br />
            <em style={{ color: "#C58D84", fontStyle: "italic" }}>Beloved Clients</em>
          </h2>
        </AnimatedSection>

        {/* Testimonial Slider */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="bg-ivory px-10 py-14 lg:px-20 lg:py-16 text-center relative"
              >
                {/* Quote Icon */}
                <Quote
                  size={36}
                  strokeWidth={1}
                  className="text-blush mx-auto mb-8"
                />

                {/* Stars */}
                <div className="flex justify-center gap-1 mb-8">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span key={i} className="text-champagne text-lg">★</span>
                  ))}
                </div>

                {/* Quote Text */}
                <blockquote
                  className="text-charcoal/80 mb-10 leading-relaxed"
                  style={{
                    fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    fontStyle: "italic",
                    fontWeight: 400,
                    fontSize: "clamp(1.15rem, 2.5vw, 1.45rem)",
                  }}
                >
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div>
                  <div className="h-px w-12 bg-blush mx-auto mb-5" />
                  <p
                    className="text-charcoal text-xl mb-1"
                    style={{
                      fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                      fontWeight: 400,
                    }}
                  >
                    {t.name}
                  </p>
                  <p className="font-body text-[0.6rem] tracking-[0.25em] uppercase text-warm-gray">
                    {t.role} · {t.event}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-6 mt-10">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-11 h-11 border border-blush/50 flex items-center justify-center text-warm-gray hover:border-dusty-rose hover:text-dusty-rose transition-all duration-300"
              >
                <ChevronLeft size={16} strokeWidth={1.5} />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={`transition-all duration-300 ${
                      i === current ? "w-6 h-1.5 bg-dusty-rose" : "w-1.5 h-1.5 bg-blush/50 rounded-full"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                aria-label="Next testimonial"
                className="w-11 h-11 border border-blush/50 flex items-center justify-center text-warm-gray hover:border-dusty-rose hover:text-dusty-rose transition-all duration-300"
              >
                <ChevronRight size={16} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
