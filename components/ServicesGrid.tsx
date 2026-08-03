"use client";

import { motion } from "framer-motion";
import ServiceCard from "./ServiceCard";
import { siteConfig } from "@/lib/siteConfig";

export default function ServicesGrid() {
  return (
    <section
      id="services"
      className="section-py"
      style={{ background: "linear-gradient(180deg, #0b1220 0%, #111827 100%)" }}
      aria-label="Our services"
    >
      <div className="container-site">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="text-gold text-xs font-semibold uppercase tracking-widest">
              What We Do
            </span>
            <div className="h-px w-8 bg-gold" aria-hidden="true" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-white mb-4">
            Comprehensive Business Setup{" "}
            <span className="text-gold-gradient">Services</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-base leading-relaxed">
            From company formation to ongoing compliance — we handle the
            complexity so you can focus on growing your business.
          </p>
        </motion.div>

        {/* Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label="Service cards"
        >
          {siteConfig.services.map((service, i) => (
            <div key={service.id} role="listitem">
              <ServiceCard service={service} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
