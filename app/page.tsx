import type { Metadata } from "next";
import Hero from "@/components/Hero";
import AboutSnapshot from "@/components/AboutSnapshot";
import ServicesGrid from "@/components/ServicesGrid";
import ProcessSteps from "@/components/ProcessSteps";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Bright Expert — Business Setup Consultancy in UAE",
  description:
    "Start your business in the UAE with confidence. Bright Expert provides expert guidance on company formation, trade licensing, VAT registration, corporate tax, bank account opening, and PRO services.",
  openGraph: {
    title: "Bright Expert — Business Setup Consultancy in UAE",
    description:
      "Start your business in the UAE with confidence. Expert guidance on company formation, licensing, tax registration, and more.",
    images: [{ url: "/images/hero-dubai-skyline.jpg", width: 1200, height: 630 }],
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSnapshot />
      <ServicesGrid />
      <ProcessSteps />
      <WhyChooseUs />
      <Testimonials />
      <CTABanner />
    </>
  );
}
