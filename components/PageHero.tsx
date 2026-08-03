"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
}

export default function PageHero({
  title,
  subtitle,
  image,
  imageAlt,
}: PageHeroProps) {
  return (
    <section
      className="relative flex items-center justify-center overflow-hidden"
      style={{ minHeight: "42vh" }}
      aria-label={`${title} page hero`}
    >
      {/* Background Image */}
      <Image
        src={image}
        alt={imageAlt}
        fill
        style={{ objectFit: "cover", objectPosition: "center" }}
        className="select-none"
        loading="eager"
        sizes="100vw"
      />

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(11,18,32,0.75) 0%, rgba(11,18,32,0.65) 50%, rgba(11,18,32,0.90) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Gold shimmer line at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(201,162,75,0.5) 50%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 container-site text-center py-20 pt-36">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' as const }}
        >
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold" aria-hidden="true" />
            <span className="text-gold text-xs font-semibold uppercase tracking-[0.2em]">
              Bright Expert
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold" aria-hidden="true" />
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-white font-heading leading-tight mb-4">
            {title}
          </h1>

          {subtitle && (
            <p className="text-base md:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
