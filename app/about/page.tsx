import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CTABanner from "@/components/CTABanner";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Bright Expert — a UAE-based private business consultancy helping entrepreneurs and investors set up companies across mainland, free zone, and offshore jurisdictions.",
  openGraph: {
    title: "About Bright Expert — UAE Business Consultancy",
    description:
      "Our story, mission, and why we're the trusted choice for business setup in the UAE.",
    images: [{ url: "/images/about-difc.jpg", width: 1200, height: 630 }],
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Bright Expert"
        subtitle="We simplify business setup in the UAE — from your first question to your first transaction."
        image="/images/about-difc.jpg"
        imageAlt="Dubai International Financial Centre — DIFC business district"
      />
      <AboutContent />
      <CTABanner />
    </>
  );
}
