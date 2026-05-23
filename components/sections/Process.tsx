import AnimatedSection from "@/components/ui/AnimatedSection";
import { MessageCircle, CalendarDays, Palette, Star } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Inquiry",
    description:
      "Reach out via our contact form or DM on Instagram. Tell us about your vision, event date, and any inspiration you have in mind.",
  },
  {
    number: "02",
    icon: CalendarDays,
    title: "Consultation",
    description:
      "We schedule a personal consultation — in-person or virtual — to deeply understand your style, preferences, and event goals.",
  },
  {
    number: "03",
    icon: Palette,
    title: "Design Planning",
    description:
      "Our team curates a bespoke design proposal tailored to your vision, complete with mood boards, colour palettes, and detailed quotes.",
  },
  {
    number: "04",
    icon: Star,
    title: "Installation Day",
    description:
      "We arrive, set up, and transform your venue — leaving you free to enjoy every magical moment of your celebration.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-28 lg:py-36 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <AnimatedSection className="text-center mb-20">
          <span className="font-body text-[0.62rem] tracking-[0.35em] uppercase text-dusty-rose block mb-4">
            How It Works
          </span>
          <h2
            className="text-charcoal leading-tight mb-6"
            style={{
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              fontWeight: 300,
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
            }}
          >
            Your Journey to a<br />
            <em style={{ color: "#C58D84", fontStyle: "italic" }}>Flawless Event</em>
          </h2>
          <p className="font-body text-warm-gray text-base max-w-xl mx-auto leading-relaxed">
            From your first inquiry to the final installation, we guide you every step of the way.
          </p>
        </AnimatedSection>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-14 left-[12.5%] right-[12.5%] h-px bg-blush/60" />

          {steps.map((step, i) => (
            <AnimatedSection key={step.number} delay={i * 0.12} className="relative">
              <div className="flex flex-col items-center text-center px-6 pt-0 pb-8">
                {/* Icon Circle */}
                <div className="relative mb-8 z-10">
                  <div className="w-28 h-28 rounded-full bg-white border border-blush/50 flex items-center justify-center shadow-[0_0_0_8px_#FAF7F3]">
                    <step.icon size={28} strokeWidth={1.2} className="text-dusty-rose" />
                  </div>
                  {/* Step number */}
                  <span
                    className="absolute -top-2 -right-2 text-[0.6rem] tracking-[0.15em] bg-dusty-rose text-white w-7 h-7 rounded-full flex items-center justify-center"
                    style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 500 }}
                  >
                    {i + 1}
                  </span>
                </div>

                {/* Content */}
                <span className="font-body text-[0.55rem] tracking-[0.3em] uppercase text-dusty-rose/60 block mb-2">
                  Step {step.number}
                </span>
                <h3
                  className="text-charcoal mb-4"
                  style={{
                    fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    fontWeight: 400,
                    fontSize: "1.5rem",
                  }}
                >
                  {step.title}
                </h3>
                <p className="font-body text-sm text-warm-gray leading-relaxed">{step.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
