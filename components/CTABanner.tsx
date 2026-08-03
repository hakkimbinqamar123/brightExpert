"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function CTABanner() {
  return (
    <section
      className="relative overflow-hidden py-20"
      aria-label="Call to action — start your business"
    >
      {/* Gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(201,162,75,0.14) 0%, rgba(11,18,32,1) 30%, rgba(11,18,32,1) 70%, rgba(201,162,75,0.14) 100%)",
          backgroundColor: "#0b1220",
        }}
        aria-hidden="true"
      />

      {/* Decorative orbs */}
      <div
        className="absolute -top-20 -left-20 w-64 h-64 rounded-full blur-3xl opacity-20"
        style={{ background: "radial-gradient(circle, #c9a24b, transparent)" }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full blur-3xl opacity-15"
        style={{ background: "radial-gradient(circle, #c9a24b, transparent)" }}
        aria-hidden="true"
      />

      {/* Top gold line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(201,162,75,0.5) 50%, transparent)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 container-site text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' as const }}
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-gold" aria-hidden="true" />
            <span className="text-gold text-xs font-semibold uppercase tracking-widest">
              Get Started Today
            </span>
            <div className="h-px w-10 bg-gold" aria-hidden="true" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white mb-4 max-w-3xl mx-auto leading-tight">
            Ready to Launch Your Business in the{" "}
            <span className="text-gold-gradient">UAE?</span>
          </h2>

          <p className="text-base md:text-lg text-text-secondary max-w-xl mx-auto mb-10 leading-relaxed">
            Book your free consultation today and let our experts guide you
            through every step of your UAE business journey.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/contact"
              id="cta-banner-primary"
              className="btn-gold text-navy font-semibold px-8 py-4 rounded-lg inline-flex items-center gap-2 text-base shadow-gold w-full sm:w-auto justify-center"
            >
              Book Free Consultation
              <ArrowRight size={18} />
            </Link>
            <a
              href={siteConfig.contact.phoneHref}
              id="cta-banner-phone"
              className="border-2 border-gold/40 text-gold font-semibold px-8 py-4 rounded-lg inline-flex items-center gap-2 text-base hover:bg-gold/10 hover:border-gold transition-all duration-300 w-full sm:w-auto justify-center"
              aria-label="Call us"
            >
              <Phone size={18} />
              {siteConfig.contact.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
