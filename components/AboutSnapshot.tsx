"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, AlertCircle } from "lucide-react";
import { itemVariants } from "./ui/SectionWrapper";
import { siteConfig } from "@/lib/siteConfig";

const highlights = [
  "Expert team with deep UAE regulatory knowledge",
  "Fast turnaround — most setups completed in days",
  "Transparent, fixed pricing with no hidden fees",
  "End-to-end support from consultation to approval",
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function AboutSnapshot() {
  return (
    <section
      className="section-py bg-navy"
      aria-label="About Bright Expert"
    >
      <div className="container-site">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Image */}
          <motion.div
            variants={itemVariants}
            className="relative rounded-2xl overflow-hidden order-2 lg:order-1"
            style={{ minHeight: "460px" }}
          >
            <Image
              src="/images/service-handshake.jpg"
              alt="Bright Expert consultants meeting clients in a Dubai office"
              fill
              style={{ objectFit: "cover" }}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Decorative gold corner accents */}
            <div
              className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-gold rounded-tl"
              aria-hidden="true"
            />
            <div
              className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-gold rounded-br"
              aria-hidden="true"
            />
            {/* Floating badge */}
            <div className="absolute bottom-6 left-6 glass-card p-4 max-w-xs">
              <p className="text-gold text-2xl font-extrabold font-heading">
                500+
              </p>
              <p className="text-text-secondary text-sm">
                Businesses successfully set up across mainland & free zones
              </p>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            variants={itemVariants}
            className="order-1 lg:order-2"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-4">
              <div
                className="h-px w-8 bg-gold"
                aria-hidden="true"
              />
              <span className="text-gold text-xs font-semibold uppercase tracking-widest">
                About Us
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-white leading-tight mb-5">
              A Private Consultancy Built to{" "}
              <span className="text-gold-gradient">Simplify Your UAE Journey</span>
            </h2>

            <p className="text-text-secondary leading-relaxed mb-6 text-base">
              Bright Expert is a UAE-based independent business consultancy
              specialising in company formation across mainland, free zone, and
              offshore jurisdictions. We guide international entrepreneurs,
              investors, and SMEs through every step — from choosing the right
              business structure to obtaining approvals and beyond.
            </p>

            {/* Highlights */}
            <ul className="space-y-3 mb-8" role="list" aria-label="Our key advantages">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-gold mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-text-primary leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* Disclaimer */}
            <div className="flex gap-2 p-3 rounded-lg bg-white/4 border border-white/8 mb-8">
              <AlertCircle
                size={16}
                className="text-text-muted mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <p className="text-xs text-text-muted leading-relaxed">
                {siteConfig.disclaimer}
              </p>
            </div>

            <Link
              href="/about"
              id="about-snapshot-cta"
              className="inline-flex items-center gap-2 text-gold font-semibold text-sm hover:gap-3 transition-all duration-200"
            >
              Learn More About Us
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
