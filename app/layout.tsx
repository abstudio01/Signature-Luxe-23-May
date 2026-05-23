import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Signature Luxe Creations | Luxury Event Styling & Balloon Installations",
    template: "%s | Signature Luxe Creations",
  },
  description:
    "Brisbane's premier luxury event styling and balloon installation studio. Bespoke experiences for weddings, baby showers, bridal showers, birthdays, and corporate events. Where Precision Meets Luxury.",
  keywords: [
    "luxury event styling",
    "balloon installations",
    "wedding styling",
    "baby shower decorations",
    "bridal shower styling",
    "corporate event styling",
    "Brisbane event stylist",
    "luxury balloons",
    "bespoke event design",
    "Signature Luxe Creations",
  ],
  authors: [{ name: "Signature Luxe Creations" }],
  creator: "Signature Luxe Creations",
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "https://signatureluxecreations.com.au",
    siteName: "Signature Luxe Creations",
    title: "Signature Luxe Creations | Luxury Event Styling & Balloon Installations",
    description:
      "Bespoke balloon installations and luxury event styling crafted with elegance, creativity, and precision.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Signature Luxe Creations - Luxury Event Styling",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Signature Luxe Creations | Luxury Event Styling",
    description:
      "Bespoke balloon installations and luxury event styling crafted with elegance, creativity, and precision.",
    images: ["https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200&q=80"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://signatureluxecreations.com.au",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable}`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
