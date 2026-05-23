"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { ArrowRight } from "lucide-react";

const services = [
  {
    id: 1,
    title: "Balloon Installations",
    description:
      "Breathtaking organic balloon arches, clouds, and statement installations that transform any space into a breathtaking celebration.",
    image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&q=80",
    tag: "Signature Service",
  },
  {
    id: 2,
    title: "Weddings",
    description:
      "Elevate your most precious day with our bespoke wedding styling — from ceremony backdrops to reception centrepieces.",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80",
    tag: "Most Popular",
  },
  {
    id: 3,
    title: "Baby Showers",
    description:
      "Welcoming new life with tender, beautiful installations crafted to capture pure joy and the sweetness of new beginnings.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    tag: "Trending",
  },
  {
    id: 4,
    title: "Bridal Showers",
    description:
      "Celebrate love's prelude with feminine, elegant styling tailored to the bride's vision — intimate and utterly beautiful.",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80",
    tag: "Luxury Experience",
  },
  {
    id: 5,
    title: "Corporate Events",
    description:
      "Professional luxury for brand launches, award nights, and corporate celebrations. Leave a lasting impression on every guest.",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80",
    tag: "Brand Events",
  },
  {
    id: 6,
    title: "Custom Styling",
    description:
      "Your vision, our expertise. Fully bespoke event experiences designed exclusively around your unique aesthetic and story.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80",
    tag: "Bespoke",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 lg:py-36 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <AnimatedSection className="text-center mb-20">
          <span className="font-body text-[0.62rem] tracking-[0.35em] uppercase text-dusty-rose block mb-4">
            What We Create
          </span>
          <h2
            className="text-charcoal leading-tight mb-6"
            style={{
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              fontWeight: 300,
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
            }}
          >
            Services Crafted for<br />
            <em style={{ color: "#C58D84", fontStyle: "italic" }}>Every Celebration</em>
          </h2>
          <p className="font-body text-warm-gray text-base max-w-xl mx-auto leading-relaxed">
            From intimate gatherings to grand celebrations, each event is treated as a unique work of art.
          </p>
        </AnimatedSection>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, i) => (
            <AnimatedSection key={service.id} delay={i * 0.08}>
              <ServiceCard service={service} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: (typeof services)[0] }) {
  return (
    <motion.div
      className="group relative overflow-hidden bg-ivory cursor-pointer"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Image */}
      <div className="relative h-72 overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-all duration-500" />
        {/* Tag */}
        <div className="absolute top-4 left-4">
          <span className="font-body text-[0.55rem] tracking-[0.25em] uppercase bg-white/90 text-dusty-rose px-3 py-1.5">
            {service.tag}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-7">
        <h3
          className="text-charcoal mb-3 leading-snug"
          style={{
            fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
            fontWeight: 400,
            fontSize: "1.55rem",
          }}
        >
          {service.title}
        </h3>
        <p className="font-body text-sm text-warm-gray leading-relaxed mb-5">{service.description}</p>
        <div className="flex items-center gap-2 text-dusty-rose group-hover:gap-3 transition-all duration-300">
          <span className="font-body text-[0.62rem] tracking-[0.2em] uppercase">Learn More</span>
          <ArrowRight size={13} strokeWidth={1.5} />
        </div>
      </div>
    </motion.div>
  );
}
