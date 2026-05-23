import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import About from "@/components/sections/About";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import InstagramFeed from "@/components/sections/InstagramFeed";
import Contact from "@/components/sections/Contact";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Signature Luxe Creations",
  description:
    "Brisbane's premier luxury event styling and balloon installation studio. Bespoke experiences for weddings, baby showers, bridal showers, birthdays, and corporate events.",
  url: "https://signatureluxecreations.com.au",
  telephone: "+61400000000",
  email: "hello@signatureluxecreations.com.au",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Brisbane",
    addressRegion: "Queensland",
    addressCountry: "AU",
  },
  sameAs: [
    "https://instagram.com/signatureluxecreations",
    "https://facebook.com/signatureluxecreations",
  ],
  priceRange: "$$$",
  image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <Navbar />

      <main>
        <Hero />
        <Services />
        <Portfolio />
        <About />
        <Process />
        <Testimonials />
        <InstagramFeed />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
