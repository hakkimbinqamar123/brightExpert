"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Target, Eye, Globe, Award, TrendingUp, Users, Lightbulb, Users2, Rocket, Globe2 } from "lucide-react";
import StatsCounter from "@/components/StatsCounter";

// ── Data ──────────────────────────────────────────────────────────────────

const missionVision = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To make UAE business setup accessible, transparent, and efficient for every entrepreneur — regardless of their background or experience with local regulations.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    text: "To be the most trusted independent business consultancy in the UAE, known for our integrity, expertise, and the genuine success of every client we serve.",
  },
];

const whyUAE = [
  { icon: Globe, title: "Global Connectivity", text: "Dubai connects East and West — a gateway to 3 billion consumers within a 4-hour flight radius." },
  { icon: Award, title: "0% Personal Income Tax", text: "No personal income tax and competitive corporate tax rates make the UAE one of the world's most attractive business destinations." },
  { icon: TrendingUp, title: "100% Foreign Ownership", text: "Recent reforms allow 100% foreign ownership in most mainland business activities, eliminating the need for a local sponsor." },
  { icon: Users, title: "World-Class Free Zones", text: "Over 40 free zones offer specialised ecosystems for technology, finance, media, healthcare, and more — each with unique incentives." },
];

const teamMembers = [
  { name: "Aisha Rahman", title: "Business Setup Advisor", initials: "AR" },
  { name: "Khalid Al-Mansouri", title: "Legal & Compliance Expert", initials: "KA" },
  { name: "Sophie Laurent", title: "Client Relations Manager", initials: "SL" },
  { name: "David Chen", title: "Financial Consultancy Lead", initials: "DC" },
];

const storyChapters = [
  {
    id: "ch1",
    icon: Lightbulb,
    chapter: "Chapter 01",
    tag: "The Problem",
    heading: "International entrepreneurs were left navigating a maze alone.",
    body: "When ambitious entrepreneurs arrived in the UAE, they were met with fragmented advice, confusing government portals, and consultancies more focused on upselling than outcomes. Our founders experienced this firsthand — and decided to fix it.",
    image: "/images/service-trade-license.jpg",
    imageAlt: "Business documents and trade license paperwork on a desk",
    flip: false,
  },
  {
    id: "ch2",
    icon: Users2,
    chapter: "Chapter 02",
    tag: "The Expertise",
    heading: "Decades of combined knowledge, assembled in one place.",
    body: "Our team spent years embedded in mainland licensing authorities, free zone registrations, FTA tax compliance, and government relations — building the institutional knowledge most entrepreneurs could never access alone.",
    image: "/images/team-office.jpg",
    imageAlt: "Bright Expert team collaborating in a Dubai office with skyline view",
    flip: true,
  },
  {
    id: "ch3",
    icon: Rocket,
    chapter: "Chapter 03",
    tag: "The Solution",
    heading: "We built the consultancy we wished had existed.",
    body: "Bright Expert was founded with one purpose: to make UAE business setup transparent, efficient, and genuinely supportive. No jargon. No surprises. Just expert guidance from first enquiry to business approval and beyond.",
    image: "/images/service-handshake.jpg",
    imageAlt: "Business professionals shaking hands in a modern Dubai office",
    flip: false,
  },
  {
    id: "ch4",
    icon: Globe2,
    chapter: "Chapter 04",
    tag: "Today",
    heading: "500+ Businesses. 30+ Countries. One mission.",
    body: "Today, Bright Expert serves clients from over 30 countries — guiding them through every stage of their UAE business journey, from choosing the right structure to obtaining approvals and scaling their operations with confidence.",
    image: "/images/why-uae-marina.jpg",
    imageAlt: "Aerial view of Dubai Marina representing Bright Expert's global reach",
    flip: true,
  },
];

// ── Chapter Card (individual story beat) ──────────────────────────────────

function ChapterCard({ chapter, index }: { chapter: (typeof storyChapters)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const Icon = chapter.icon;
  const isFlipped = chapter.flip;

  return (
    <div ref={ref} className="relative" id={chapter.id}>
      {/* Chapter grid */}
      <div
        className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
          isFlipped ? "lg:grid-flow-dense" : ""
        }`}
      >
        {/* Image side */}
        <motion.div
          className={`relative rounded-2xl overflow-hidden shadow-card ${isFlipped ? "lg:col-start-2" : ""}`}
          style={{ minHeight: "380px" }}
          initial={{ opacity: 0, x: isFlipped ? 48 : -48 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
        >
          <Image
            src={chapter.image}
            alt={chapter.imageAlt}
            fill
            style={{ objectFit: "cover", objectPosition: "center" }}
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          {/* Gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: isFlipped
                ? "linear-gradient(to right, rgba(11,18,32,0.35) 0%, transparent 60%)"
                : "linear-gradient(to left, rgba(11,18,32,0.35) 0%, transparent 60%)",
            }}
            aria-hidden="true"
          />
          {/* Corner accents */}
          <div className="absolute top-4 left-4 w-7 h-7 border-t-2 border-l-2 border-gold/60 rounded-tl" aria-hidden="true" />
          <div className="absolute bottom-4 right-4 w-7 h-7 border-b-2 border-r-2 border-gold/60 rounded-br" aria-hidden="true" />

          {/* Chapter badge on image */}
          <div
            className="absolute top-4 right-4 glass-card px-3 py-1.5 flex items-center gap-2"
            style={{ borderRadius: "0.5rem" }}
          >
            <div
              className="w-6 h-6 rounded-md flex items-center justify-center shrink-0"
              style={{ background: "linear-gradient(135deg, #c9a24b, #e0be7a)" }}
              aria-hidden="true"
            >
              <Icon size={13} className="text-navy" />
            </div>
            <span className="text-xs font-bold text-gold tracking-wider">{chapter.chapter}</span>
          </div>
        </motion.div>

        {/* Text side */}
        <motion.div
          className={isFlipped ? "lg:col-start-1 lg:row-start-1" : ""}
          initial={{ opacity: 0, x: isFlipped ? -48 : 48 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          {/* Tag */}
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="text-gold text-xs font-bold uppercase tracking-[0.2em]">
              {chapter.tag}
            </span>
          </div>

          {/* Chapter label */}
          <p className="text-text-muted text-xs font-semibold uppercase tracking-widest mb-3">
            {chapter.chapter}
          </p>

          {/* Heading */}
          <h3 className="text-2xl md:text-3xl font-extrabold font-heading text-white leading-snug mb-5">
            {chapter.heading}
          </h3>

          {/* Body */}
          <p className="text-text-secondary text-base leading-relaxed mb-6">
            {chapter.body}
          </p>

          {/* Index indicator dots */}
          <div className="flex gap-2 mt-2" aria-hidden="true">
            {storyChapters.map((_, i) => (
              <div
                key={i}
                className="h-1 rounded-full transition-all duration-300"
                style={{
                  width: i === index ? "2rem" : "0.5rem",
                  background: i === index
                    ? "linear-gradient(90deg, #c9a24b, #e0be7a)"
                    : "rgba(201,162,75,0.2)",
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────

export default function AboutContent() {
  const roadmapRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: roadmapRef,
    offset: ["start center", "end center"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <>
      {/* ── STORYTELLING ROADMAP ─────────────────────────────────────────── */}
      <section
        ref={roadmapRef}
        className="bg-navy relative overflow-hidden"
        aria-label="Our story — the Bright Expert journey"
        style={{ paddingTop: "5rem", paddingBottom: "5rem" }}
      >
        {/* Ambient glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(201,162,75,0.05) 0%, transparent 70%)" }}
          aria-hidden="true"
        />

        <div className="container-site">
          {/* Section header */}
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="h-px w-10 bg-gradient-to-r from-transparent to-gold" aria-hidden="true" />
              <span className="text-gold text-xs font-bold uppercase tracking-[0.25em]">Our Story</span>
              <div className="h-px w-10 bg-gradient-to-l from-transparent to-gold" aria-hidden="true" />
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-white leading-tight mb-5">
              Built by Practitioners,{" "}
              <span className="text-gold-gradient">for Entrepreneurs</span>
            </h2>
            <p className="text-text-secondary text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Four chapters. One mission. Here&apos;s the story of how Bright Expert came to be.
            </p>
          </motion.div>

          {/* Roadmap: vertical line + chapters */}
          <div className="relative">
            {/* Central vertical line (desktop only) */}
            <div
              className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
              style={{ background: "rgba(201,162,75,0.08)" }}
              aria-hidden="true"
            >
              {/* Animated gold fill */}
              <motion.div
                className="absolute top-0 left-0 w-full rounded-full"
                style={{
                  height: lineHeight,
                  background: "linear-gradient(180deg, #c9a24b 0%, #e0be7a 50%, #c9a24b 100%)",
                  boxShadow: "0 0 12px rgba(201,162,75,0.5)",
                }}
              />
            </div>

            {/* Chapter cards with spacing */}
            <div className="flex flex-col gap-24 lg:gap-32">
              {storyChapters.map((chapter, i) => (
                <div key={chapter.id} className="relative">
                  {/* Center node dot (desktop) */}
                  <motion.div
                    className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 items-center justify-center"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, delay: 0.3, type: "spring", stiffness: 200 }}
                    aria-hidden="true"
                  >
                    {/* Outer ring pulse */}
                    <motion.div
                      className="absolute w-14 h-14 rounded-full border border-gold/20"
                      animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0, 0.4] }}
                      transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: i * 0.5 }}
                    />
                    {/* Node circle */}
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-extrabold font-heading text-navy z-10 relative"
                      style={{ background: "linear-gradient(135deg, #c9a24b, #e0be7a)", boxShadow: "0 0 20px rgba(201,162,75,0.4)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </div>
                  </motion.div>

                  <ChapterCard chapter={chapter} index={i} />
                </div>
              ))}
            </div>

            {/* Final node: "You're Next" */}
            <motion.div
              className="flex flex-col items-center mt-20 gap-4"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              {/* Line cap */}
              <div
                className="hidden lg:block w-px h-12"
                style={{ background: "linear-gradient(180deg, #c9a24b, transparent)" }}
                aria-hidden="true"
              />
              {/* End badge */}
              <div
                className="glass-card px-8 py-5 text-center max-w-sm"
                style={{ border: "1px solid rgba(201,162,75,0.3)" }}
              >
                <p className="text-xs text-gold font-bold uppercase tracking-widest mb-2">Your chapter starts here</p>
                <p className="text-sm text-text-secondary">
                  Ready to write your own UAE business success story? We&apos;re with you every step of the way.
                </p>
                <a
                  href="/contact"
                  id="story-cta"
                  className="inline-flex mt-4 btn-gold text-navy text-xs font-bold px-5 py-2.5 rounded-lg"
                >
                  Book Free Consultation
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── MISSION & VISION ─────────────────────────────────────────────── */}
      <section className="section-py bg-charcoal" aria-label="Mission and vision">
        <div className="container-site">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-white">
              Mission &amp;{" "}
              <span className="text-gold-gradient">Vision</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {missionVision.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  className="glass-card p-8 flex flex-col gap-5"
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  aria-label={item.title}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, rgba(201,162,75,0.18), rgba(201,162,75,0.06))", border: "1px solid rgba(201,162,75,0.25)" }}
                    aria-hidden="true"
                  >
                    <Icon size={22} className="text-gold" />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-white">{item.title}</h3>
                  <p className="text-text-secondary leading-relaxed">{item.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── WHY UAE ──────────────────────────────────────────────────────── */}
      <section className="section-py bg-navy" aria-label="Why choose the UAE">
        <div className="container-site">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative rounded-2xl overflow-hidden" style={{ minHeight: "420px" }}>
              <Image
                src="/images/why-uae-marina.jpg"
                alt="Aerial view of Dubai Marina at dusk"
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-gold rounded-tl" aria-hidden="true" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-gold rounded-br" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-gold" aria-hidden="true" />
                <span className="text-gold text-xs font-semibold uppercase tracking-widest">Why UAE?</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-white mb-8 leading-tight">
                Why Entrepreneurs Choose{" "}
                <span className="text-gold-gradient">Dubai &amp; the UAE</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {whyUAE.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      className="flex gap-4"
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                    >
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                        style={{ background: "linear-gradient(135deg, rgba(201,162,75,0.15), rgba(201,162,75,0.05))", border: "1px solid rgba(201,162,75,0.2)" }}
                        aria-hidden="true"
                      >
                        <Icon size={18} className="text-gold" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white mb-1">{item.title}</h3>
                        <p className="text-xs text-text-secondary leading-relaxed">{item.text}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── TEAM ─────────────────────────────────────────────────────────── */}
      <section className="section-py bg-charcoal" aria-label="Our team">
        <div className="container-site">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="text-gold text-xs font-semibold uppercase tracking-widest">Our Team</span>
              <div className="h-px w-8 bg-gold" aria-hidden="true" />
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-white">
              Meet Your{" "}
              <span className="text-gold-gradient">Expert Advisors</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                className="glass-card p-6 flex flex-col items-center text-center gap-4"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                aria-label={`${member.name}, ${member.title}`}
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-extrabold font-heading text-navy"
                  style={{ background: "linear-gradient(135deg, #c9a24b, #e0be7a)" }}
                  aria-hidden="true"
                >
                  {member.initials}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">{member.name}</h3>
                  <p className="text-xs text-gold mt-1">{member.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────────────────── */}
      <section
        className="section-py"
        style={{ background: "linear-gradient(135deg, rgba(201,162,75,0.06) 0%, #0b1220 50%, rgba(201,162,75,0.06) 100%)", backgroundColor: "#0b1220" }}
        aria-label="Company achievements"
      >
        <div className="container-site">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-extrabold font-heading text-white">
              Our Impact in{" "}
              <span className="text-gold-gradient">Numbers</span>
            </h2>
          </motion.div>
          <StatsCounter />
        </div>
      </section>
    </>
  );
}
