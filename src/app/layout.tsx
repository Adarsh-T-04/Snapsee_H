import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { CookieBanner } from "@/components/ui/CookieBanner";
import { AnalyticsScripts } from "@/components/ui/Analytics";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.snapseeh.site"),
  verification: {
    google: 'crlWuQXBN4MPrxr6lEsdsxTnmHI9y1IK8d0db-WBXto',
  },
  title: "Snapsee | Creative Studio & Brand Design",
  description: "A sophisticated, minimalist and luxurious branding and digital design studio. Creating thoughtful visual identities, high-end editorial web experiences, and bespoke design systems.",
  keywords: [
    "Creative Agency",
    "Brand Identity Studio",
    "Editorial Web Design",
    "Digital Design Studio",
    "Luxury Branding",
    "Product Design",
    "Motion Design",
    "Visual Systems"
  ],
  authors: [{ name: "Snapsee Creative Studio" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.snapseeh.site",
    title: "Snapsee | Creative Studio & Brand Design",
    description: "A sophisticated, minimalist and luxurious branding and digital design studio.",
    siteName: "Snapsee Studio",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Snapsee Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Snapsee | Creative Studio & Brand Design",
    description: "Sophisticated brand identities and bespoke digital experiences.",
    images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#F5F0E7] text-[#24221F] min-h-screen flex flex-col selection:bg-[#C66A3D] selection:text-white font-sans antialiased">
        <AnalyticsScripts />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppButton />
        <CookieBanner />
      </body>
    </html>
  );
}
