"use client";

import { motion } from "framer-motion";
import { ShieldCheck, DollarSign, HeadphonesIcon, Zap } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Licensed & Experienced Team",
    description:
      "Our advisors have deep knowledge of UAE regulatory frameworks, free zones, and mainland licensing across all business activities.",
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    description:
      "No hidden fees. No surprises. You receive a clear, itemised quote before we begin — what you see is what you pay.",
  },
  {
    icon: HeadphonesIcon,
    title: "End-to-End Support",
    description:
      "From initial consultation to post-setup compliance, we're with you at every milestone of your UAE business journey.",
  },
  {
    icon: Zap,
    title: "Fast Processing",
    description:
      "We know time is money. Our streamlined process and strong relationships with authorities enable rapid turnaround times.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="section-py bg-navy"
      aria-label="Why choose Bright Expert"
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
              Why Us
            </span>
            <div className="h-px w-8 bg-gold" aria-hidden="true" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-white mb-4">
            The Bright Expert{" "}
            <span className="text-gold-gradient">Advantage</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-base leading-relaxed">
            We combine deep local expertise with a client-first approach to
            deliver a business setup experience unlike any other.
          </p>
        </motion.div>

        {/* Feature tiles */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          role="list"
          aria-label="Key advantages"
        >
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                role="listitem"
                className="glass-card p-7 flex flex-col gap-4 group hover:border-gold/30 transition-all duration-300 hover:shadow-[0_4px_30px_rgba(201,162,75,0.08)]"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: 'easeOut' as const,
                }}
                whileHover={{ y: -4 }}
                aria-label={feat.title}
              >
                <div
                  className="w-11 h-11 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(201,162,75,0.15), rgba(201,162,75,0.05))",
                    border: "1px solid rgba(201,162,75,0.2)",
                  }}
                  aria-hidden="true"
                >
                  <Icon size={20} className="text-gold" />
                </div>
                <h3 className="text-base font-bold font-heading text-white leading-snug">
                  {feat.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {feat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
