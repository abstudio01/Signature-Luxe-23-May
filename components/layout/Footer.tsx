import Link from "next/link";
import { Globe, Share2, Mail, Phone, MapPin } from "lucide-react";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#about", label: "About" },
  { href: "#process", label: "Our Process" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

const services = [
  "Balloon Installations",
  "Weddings",
  "Baby Showers",
  "Bridal Showers",
  "Corporate Events",
  "Custom Styling",
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white/70">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3
              className="text-white text-2xl mb-2 leading-tight"
              style={{ fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif", fontWeight: 400 }}
            >
              Signature Luxe Creations
            </h3>
            <p className="font-body text-[0.6rem] tracking-[0.3em] uppercase text-blush mb-6">
              Where Precision Meets Luxury
            </p>
            <p className="font-body text-sm leading-relaxed text-white/50 mb-8 max-w-xs">
              Brisbane&apos;s premier luxury event styling and balloon installation studio. Creating unforgettable
              experiences with elegance and precision.
            </p>
            {/* Social */}
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com/signatureluxecreations"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 border border-white/20 flex items-center justify-center hover:border-blush hover:text-blush transition-all duration-300"
              >
                <Globe size={15} strokeWidth={1.5} />
              </a>
              <a
                href="https://facebook.com/signatureluxecreations"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 border border-white/20 flex items-center justify-center hover:border-blush hover:text-blush transition-all duration-300"
              >
                <Share2 size={15} strokeWidth={1.5} />
              </a>
              <a
                href="mailto:hello@signatureluxecreations.com.au"
                aria-label="Email"
                className="w-9 h-9 border border-white/20 flex items-center justify-center hover:border-blush hover:text-blush transition-all duration-300"
              >
                <Mail size={15} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-body text-[0.6rem] tracking-[0.3em] uppercase text-blush mb-6">Navigate</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-white/50 hover:text-blush transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-body text-[0.6rem] tracking-[0.3em] uppercase text-blush mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="#services"
                    className="font-body text-sm text-white/50 hover:text-blush transition-colors duration-300"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-[0.6rem] tracking-[0.3em] uppercase text-blush mb-6">Get In Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={14} strokeWidth={1.5} className="text-blush mt-0.5 shrink-0" />
                <span className="font-body text-sm text-white/50 leading-relaxed">
                  Brisbane, Queensland<br />Australia
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14} strokeWidth={1.5} className="text-blush shrink-0" />
                <a
                  href="tel:+61400000000"
                  className="font-body text-sm text-white/50 hover:text-blush transition-colors duration-300"
                >
                  +61 400 000 000
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} strokeWidth={1.5} className="text-blush shrink-0" />
                <a
                  href="mailto:hello@signatureluxecreations.com.au"
                  className="font-body text-sm text-white/50 hover:text-blush transition-colors duration-300"
                >
                  hello@signatureluxecreations.com.au
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-white/30">
            © {new Date().getFullYear()} Signature Luxe Creations. All rights reserved.
          </p>
          <p className="font-body text-xs text-white/30">
            Luxury Event Styling · Brisbane, Australia
          </p>
        </div>
      </div>
    </footer>
  );
}
