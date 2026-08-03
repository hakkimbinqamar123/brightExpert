import type { Metadata } from "next";
import { plusJakartaSans, inter } from "./fonts";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://brightexpert.ae"),
  title: {
    template: "%s | Bright Expert",
    default: "Bright Expert — Business Setup Consultancy in UAE",
  },
  description:
    "Bright Expert is a UAE-based private business consultancy specialising in company formation, trade licensing, VAT registration, corporate tax, and PRO services.",
  keywords: [
    "UAE business setup",
    "company formation Dubai",
    "free zone company UAE",
    "trade license Dubai",
    "VAT registration UAE",
    "corporate tax UAE",
    "PRO services Dubai",
    "business consultancy UAE",
  ],
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: "https://brightexpert.ae",
    siteName: "Bright Expert",
    title: "Bright Expert — Business Setup Consultancy in UAE",
    description:
      "Start your business in the UAE with confidence. Expert guidance on company formation, licensing, tax registration, and more.",
    images: [
      {
        url: "/images/hero-dubai-skyline.jpg",
        width: 1200,
        height: 630,
        alt: "Bright Expert — Dubai Business Consultancy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bright Expert — Business Setup Consultancy in UAE",
    description:
      "Start your business in the UAE with confidence. Expert guidance on company formation, licensing, tax registration, and more.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${plusJakartaSans.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-navy text-text-primary antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
