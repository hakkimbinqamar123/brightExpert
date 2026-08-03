"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";
import StatsCounter from "./StatsCounter";

const trustItems = [
  { icon: Star, label: "500+ Businesses Setup" },
  { icon: CheckCircle2, label: "98% Client Satisfaction" },
  { icon: CheckCircle2, label: "10+ Years Combined Expertise" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: 'easeOut' as const },
  },
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax effects
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Animated Background Container */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: backgroundY }}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
      >
        <Image
          src="/images/hero-dubai-skyline.jpg"
          alt="Dubai skyline at golden hour — Bright Expert UAE business consultancy"
          fill
          style={{ objectFit: "cover", objectPosition: "center 30%" }}
          loading="eager"
          preload
          sizes="100vw"
          className="select-none"
        />
      </motion.div>

      {/* Floating Decorative Orbs */}
      <motion.div
        className="absolute top-[20%] left-[10%] w-64 h-64 rounded-full blur-[100px] opacity-20 pointer-events-none z-0"
        style={{ background: "radial-gradient(circle, #c9a24b, transparent)" }}
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -40, 20, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[10%] right-[10%] w-80 h-80 rounded-full blur-[120px] opacity-15 pointer-events-none z-0"
        style={{ background: "radial-gradient(circle, #c9a24b, transparent)" }}
        animate={{
          x: [0, -40, 30, 0],
          y: [0, 30, -40, 0],
          scale: [1, 1.1, 0.8, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Dark gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(165deg, rgba(11,18,32,0.82) 0%, rgba(11,18,32,0.60) 40%, rgba(11,18,32,0.90) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Gold shimmer bottom line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(201,162,75,0.6) 50%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <motion.div
        className="relative z-10 container-site text-center py-32 pt-40"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ y: textY, opacity }}
      >
        {/* Eyebrow */}
        <motion.div
          variants={fadeUp}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <motion.div
            className="h-px w-12 bg-gradient-to-r from-transparent to-gold"
            aria-hidden="true"
            animate={{ scaleX: [0.5, 1, 0.5], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: 1 }}
          />
          <span className="text-gold text-xs font-semibold uppercase tracking-[0.25em]">
            UAE Business Consultancy
          </span>
          <motion.div
            className="h-px w-12 bg-gradient-to-l from-transparent to-gold"
            aria-hidden="true"
            animate={{ scaleX: [0.5, 1, 0.5], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            style={{ originX: 0 }}
          />
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={fadeUp}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold font-heading text-white leading-[1.08] mb-6 max-w-5xl mx-auto"
        >
          Start Your Business in the{" "}
          <span className="text-gold-gradient relative inline-block">
            UAE
            {/* Subtle glow behind UAE text */}
            <motion.span
              className="absolute inset-0 bg-gold blur-2xl opacity-20 -z-10 rounded-full"
              animate={{ opacity: [0.1, 0.3, 0.1], scale: [0.9, 1.1, 0.9] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>{" "}
          with Confidence
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={fadeUp}
          className="text-base md:text-xl text-text-secondary leading-relaxed max-w-2xl mx-auto mb-10"
        >
          Bright Expert makes company formation, licensing, and compliance
          seamless — from your first consultation to your business approval and
          beyond.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-14"
        >
          <Link
            href="/contact"
            id="hero-cta-primary"
            className="btn-gold text-navy font-semibold px-8 py-4 rounded-lg inline-flex items-center gap-2 text-base shadow-gold w-full sm:w-auto justify-center group relative overflow-hidden"
          >
            {/* Button shine effect */}
            <motion.span
              className="absolute top-0 left-0 w-full h-full bg-white/30 -skew-x-12 -z-10"
              initial={{ x: "-100%" }}
              whileHover={{ x: "200%" }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
            />
            Book Free Consultation
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="#services"
            id="hero-cta-secondary"
            className="border-2 border-gold/50 text-gold font-semibold px-8 py-4 rounded-lg inline-flex items-center gap-2 text-base hover:bg-gold/10 hover:border-gold transition-all duration-300 w-full sm:w-auto justify-center"
          >
            Explore Services
          </Link>
        </motion.div>

        {/* Trust stats */}
        <motion.div
          variants={fadeUp}
          className="border-t border-white/10 pt-10 max-w-3xl mx-auto relative"
        >
          {/* Animated border glow */}
          <motion.div
             className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-px"
             style={{ background: "linear-gradient(90deg, transparent, rgba(201,162,75,0.8), transparent)" }}
             animate={{ opacity: [0, 1, 0], width: ["10%", "50%", "10%"] }}
             transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          <StatsCounter />
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gold/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.5 }}
        aria-hidden="true"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-gold/50 to-transparent"
          animate={{ scaleY: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
