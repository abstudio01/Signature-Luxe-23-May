import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";

const stats = [
  { number: "500+", label: "Events Styled" },
  { number: "7+", label: "Years Experience" },
  { number: "100%", label: "Client Satisfaction" },
];

export default function About() {
  return (
    <section id="about" className="py-28 lg:py-36 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Side */}
          <AnimatedSection direction="right" className="relative order-2 lg:order-1">
            <div className="relative h-[600px] lg:h-[720px]">
              {/* Main Image */}
              <div className="absolute inset-0 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1567521464027-f127ff144326?w=900&q=85"
                  alt="Signature Luxe Creations studio — behind the scenes of luxury event styling"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Decorative blush frame */}
              <div className="absolute -bottom-6 -right-6 w-2/3 h-2/3 border border-blush/40 -z-10" />
              {/* Accent block */}
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-cream" />
            </div>

            {/* Floating stat card */}
            <div className="absolute bottom-10 -right-4 lg:-right-10 bg-white shadow-lg px-8 py-7">
              <div
                className="text-4xl text-dusty-rose mb-1"
                style={{
                  fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  fontWeight: 300,
                }}
              >
                500+
              </div>
              <div className="font-body text-[0.6rem] tracking-[0.25em] uppercase text-warm-gray">
                Events Styled
              </div>
            </div>
          </AnimatedSection>

          {/* Text Side */}
          <AnimatedSection direction="left" className="order-1 lg:order-2">
            <span className="font-body text-[0.62rem] tracking-[0.35em] uppercase text-dusty-rose block mb-5">
              Our Story
            </span>

            <h2
              className="text-charcoal leading-tight mb-8"
              style={{
                fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                fontWeight: 300,
                fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)",
              }}
            >
              Crafting Magic,<br />
              <em style={{ color: "#C58D84", fontStyle: "italic" }}>One Event at a Time</em>
            </h2>

            <div className="h-px w-16 bg-blush mb-8" />

            <div className="space-y-5 font-body text-warm-gray text-base leading-relaxed mb-10">
              <p>
                Signature Luxe Creations was born from a deep passion for transforming ordinary spaces into
                extraordinary experiences. Founded in Brisbane, we believe that every celebration deserves to
                be a work of art.
              </p>
              <p>
                Our team of dedicated stylists brings together artistic vision, technical mastery, and an
                obsessive attention to detail to create events that are as unique as the people who celebrate
                them.
              </p>
              <p>
                From intimate baby showers to grand wedding receptions and corporate galas, we pour the same
                love and precision into every installation — because your memories deserve nothing less than
                perfection.
              </p>
            </div>

            {/* Tagline */}
            <div className="border-l-2 border-blush pl-5 mb-12">
              <p
                className="text-charcoal/80 leading-snug"
                style={{
                  fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                  fontStyle: "italic",
                  fontWeight: 400,
                  fontSize: "1.3rem",
                }}
              >
                &ldquo;Where precision meets luxury — every detail matters, every moment is curated.&rdquo;
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div
                    className="text-3xl text-dusty-rose mb-1"
                    style={{
                      fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                      fontWeight: 300,
                    }}
                  >
                    {stat.number}
                  </div>
                  <div className="font-body text-[0.58rem] tracking-[0.2em] uppercase text-warm-gray">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
