"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { MapPin, Phone, Mail, AtSign, Send, CheckCircle } from "lucide-react";

const eventTypes = [
  "Wedding",
  "Baby Shower",
  "Bridal Shower",
  "Birthday",
  "Corporate Event",
  "Other",
];

const budgetRanges = [
  "Under $500",
  "$500 – $1,000",
  "$1,000 – $2,500",
  "$2,500 – $5,000",
  "$5,000+",
  "Not sure yet",
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  eventType: string;
  budget: string;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    eventType: "",
    budget: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const inputClass =
    "w-full bg-transparent border-b border-blush/60 py-3 font-body text-sm text-charcoal placeholder-warm-gray/50 focus:outline-none focus:border-dusty-rose transition-colors duration-300";

  const selectClass =
    "w-full bg-transparent border-b border-blush/60 py-3 font-body text-sm text-charcoal focus:outline-none focus:border-dusty-rose transition-colors duration-300 appearance-none cursor-pointer";

  return (
    <section id="contact" className="py-28 lg:py-36 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <AnimatedSection className="text-center mb-20">
          <span className="font-body text-[0.62rem] tracking-[0.35em] uppercase text-dusty-rose block mb-4">
            Let&apos;s Create Together
          </span>
          <h2
            className="text-charcoal leading-tight mb-6"
            style={{
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              fontWeight: 300,
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
            }}
          >
            Begin Your<br />
            <em style={{ color: "#C58D84", fontStyle: "italic" }}>Luxury Experience</em>
          </h2>
          <p className="font-body text-warm-gray text-base max-w-xl mx-auto leading-relaxed">
            Ready to create something extraordinary? We&apos;d love to hear about your event. Fill in the form
            below and we&apos;ll be in touch within 24 hours.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24">
          {/* Contact Info */}
          <AnimatedSection direction="right" className="lg:col-span-2">
            <div className="space-y-10">
              <div>
                <h3
                  className="text-charcoal mb-6"
                  style={{
                    fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    fontWeight: 400,
                    fontSize: "1.8rem",
                  }}
                >
                  Get In Touch
                </h3>
                <p className="font-body text-warm-gray text-sm leading-relaxed">
                  Whether you have a clear vision or just a dream — we&apos;re here to bring it to life. No event is too
                  intimate or too grand.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-blush/50 flex items-center justify-center shrink-0">
                    <MapPin size={15} strokeWidth={1.5} className="text-dusty-rose" />
                  </div>
                  <div>
                    <p className="font-body text-[0.58rem] tracking-[0.25em] uppercase text-warm-gray mb-1">Location</p>
                    <p className="font-body text-sm text-charcoal">Brisbane, Queensland, Australia</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-blush/50 flex items-center justify-center shrink-0">
                    <Phone size={15} strokeWidth={1.5} className="text-dusty-rose" />
                  </div>
                  <div>
                    <p className="font-body text-[0.58rem] tracking-[0.25em] uppercase text-warm-gray mb-1">Phone</p>
                    <a href="tel:+61400000000" className="font-body text-sm text-charcoal hover:text-dusty-rose transition-colors duration-300">
                      +61 400 000 000
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-blush/50 flex items-center justify-center shrink-0">
                    <Mail size={15} strokeWidth={1.5} className="text-dusty-rose" />
                  </div>
                  <div>
                    <p className="font-body text-[0.58rem] tracking-[0.25em] uppercase text-warm-gray mb-1">Email</p>
                    <a
                      href="mailto:hello@signatureluxecreations.com.au"
                      className="font-body text-sm text-charcoal hover:text-dusty-rose transition-colors duration-300"
                    >
                      hello@signatureluxecreations.com.au
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-blush/50 flex items-center justify-center shrink-0">
                    <AtSign size={15} strokeWidth={1.5} className="text-dusty-rose" />
                  </div>
                  <div>
                    <p className="font-body text-[0.58rem] tracking-[0.25em] uppercase text-warm-gray mb-1">Instagram</p>
                    <a
                      href="https://instagram.com/signatureluxecreations"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-sm text-charcoal hover:text-dusty-rose transition-colors duration-300"
                    >
                      @signatureluxecreations
                    </a>
                  </div>
                </div>
              </div>

              {/* Decorative quote */}
              <div className="border-l-2 border-blush pl-5 mt-10">
                <p
                  className="text-warm-gray leading-snug"
                  style={{
                    fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    fontStyle: "italic",
                    fontWeight: 400,
                    fontSize: "1.15rem",
                  }}
                >
                  &ldquo;Your event deserves to be extraordinary. Let&apos;s make it happen together.&rdquo;
                </p>
              </div>
            </div>
          </AnimatedSection>

          {/* Form */}
          <AnimatedSection direction="left" className="lg:col-span-3">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="h-full flex flex-col items-center justify-center text-center py-20"
              >
                <CheckCircle size={48} strokeWidth={1} className="text-dusty-rose mb-6" />
                <h3
                  className="text-charcoal mb-4"
                  style={{
                    fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
                    fontWeight: 400,
                    fontSize: "2rem",
                  }}
                >
                  Thank You, {form.name.split(" ")[0]}!
                </h3>
                <p className="font-body text-warm-gray text-base leading-relaxed max-w-sm">
                  Your inquiry has been received. We&apos;ll be in touch within 24 hours to begin planning your
                  extraordinary event.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Row 1 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label className="font-body text-[0.58rem] tracking-[0.2em] uppercase text-warm-gray block mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="font-body text-[0.58rem] tracking-[0.2em] uppercase text-warm-gray block mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="hello@example.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label className="font-body text-[0.58rem] tracking-[0.2em] uppercase text-warm-gray block mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+61 000 000 000"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="font-body text-[0.58rem] tracking-[0.2em] uppercase text-warm-gray block mb-2">
                      Event Date *
                    </label>
                    <input
                      type="date"
                      name="eventDate"
                      required
                      value={form.eventDate}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Row 3 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label className="font-body text-[0.58rem] tracking-[0.2em] uppercase text-warm-gray block mb-2">
                      Event Type *
                    </label>
                    <select
                      name="eventType"
                      required
                      value={form.eventType}
                      onChange={handleChange}
                      className={selectClass}
                    >
                      <option value="" disabled>Select event type</option>
                      {eventTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-body text-[0.58rem] tracking-[0.2em] uppercase text-warm-gray block mb-2">
                      Budget Range
                    </label>
                    <select
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      className={selectClass}
                    >
                      <option value="" disabled>Select budget range</option>
                      {budgetRanges.map((range) => (
                        <option key={range} value={range}>{range}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="font-body text-[0.58rem] tracking-[0.2em] uppercase text-warm-gray block mb-2">
                    Tell Us About Your Vision *
                  </label>
                  <textarea
                    name="message"
                    required
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Describe your dream event — the vibe, colours, theme, or any inspiration you have..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center gap-3 font-body text-[0.65rem] tracking-[0.25em] uppercase bg-dusty-rose text-white px-12 py-4 hover:bg-blush transition-colors duration-400 disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border border-white/40 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={13} strokeWidth={1.5} />
                      Send Inquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
