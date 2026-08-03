"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  MessageSquare,
  FileCheck,
  Send,
  ThumbsUp,
} from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    number: "01",
    title: "Free Consultation",
    description:
      "Discuss your business goals, preferred jurisdiction, and activity with our expert advisors.",
  },
  {
    icon: FileCheck,
    number: "02",
    title: "Documentation",
    description:
      "We guide you through every document required — no surprises, no missing paperwork.",
  },
  {
    icon: Send,
    number: "03",
    title: "Government Submission",
    description:
      "We coordinate the submission process with the relevant UAE authorities on your behalf.",
  },
  {
    icon: ThumbsUp,
    number: "04",
    title: "Approval & Handover",
    description:
      "Receive your trade license, company documents, and full handover to run your business.",
  },
];

export default function ProcessSteps() {
  const ref = useRef<HTMLElement>(null);

  return (
    <section
      ref={ref}
      className="section-py bg-charcoal"
      aria-label="How it works process"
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
              How It Works
            </span>
            <div className="h-px w-8 bg-gold" aria-hidden="true" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-white mb-4">
            Your Business Setup{" "}
            <span className="text-gold-gradient">in 4 Simple Steps</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-base">
            We make the entire process transparent and stress-free, from first
            contact to final approval.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div
            className="absolute top-10 left-0 right-0 h-px hidden lg:block"
            style={{
              background:
                "linear-gradient(90deg, transparent 5%, rgba(201,162,75,0.2) 20%, rgba(201,162,75,0.2) 80%, transparent 95%)",
            }}
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  className="flex flex-col items-center text-center relative"
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.15,
                    ease: 'easeOut' as const,
                  }}
                  role="group"
                  aria-label={`Step ${step.number}: ${step.title}`}
                >
                  {/* Icon circle */}
                  <div className="relative mb-6">
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center z-10 relative"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(201,162,75,0.18) 0%, rgba(201,162,75,0.06) 100%)",
                        border: "2px solid rgba(201,162,75,0.35)",
                      }}
                    >
                      <Icon size={28} className="text-gold" aria-hidden="true" />
                    </div>
                    {/* Step number badge */}
                    <span
                      className="absolute -top-2 -right-2 w-7 h-7 rounded-full text-xs font-extrabold font-heading text-navy flex items-center justify-center z-20"
                      style={{
                        background:
                          "linear-gradient(135deg, #c9a24b, #e0be7a)",
                      }}
                      aria-hidden="true"
                    >
                      {i + 1}
                    </span>
                  </div>

                  <h3 className="text-base font-bold font-heading text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
