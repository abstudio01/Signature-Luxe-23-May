"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#about", label: "About" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-white/96 backdrop-blur-md shadow-[0_1px_20px_rgba(0,0,0,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-16 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex flex-col items-start">
          <span
            className="font-heading text-[1.45rem] leading-none tracking-wide text-charcoal"
            style={{ fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif", fontWeight: 400 }}
          >
            Signature Luxe Creations
          </span>
          <span className="font-body text-[0.55rem] tracking-[0.3em] uppercase text-dusty-rose mt-0.5">
            Where Precision Meets Luxury
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="font-body text-[0.65rem] tracking-[0.22em] uppercase text-charcoal/60 hover:text-dusty-rose transition-colors duration-300 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick("#contact")}
            className="font-body text-[0.65rem] tracking-[0.22em] uppercase border border-dusty-rose text-dusty-rose px-7 py-3 hover:bg-dusty-rose hover:text-white transition-all duration-400 cursor-pointer"
          >
            Book Now
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-charcoal p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="lg:hidden bg-white/98 backdrop-blur-md border-t border-blush/30"
          >
            <div className="px-6 py-10 flex flex-col gap-7">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="font-body text-[0.65rem] tracking-[0.25em] uppercase text-charcoal/70 text-left"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => handleNavClick("#contact")}
                className="font-body text-[0.65rem] tracking-[0.22em] uppercase border border-dusty-rose text-dusty-rose text-center py-4 hover:bg-dusty-rose hover:text-white transition-all duration-300"
              >
                Book Your Event
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
