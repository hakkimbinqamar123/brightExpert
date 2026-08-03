"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="section-py bg-navy" aria-label="Frequently asked questions">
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
            <span className="text-gold text-xs font-semibold uppercase tracking-widest">FAQ</span>
            <div className="h-px w-8 bg-gold" aria-hidden="true" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-white">
            Common <span className="text-gold-gradient">Questions</span>
          </h2>
        </motion.div>

        <div
          className="max-w-3xl mx-auto space-y-3"
          role="list"
          aria-label="FAQ list"
        >
          {siteConfig.faq.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                role="listitem"
                className="glass-card overflow-hidden"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <button
                  onClick={() => toggle(i)}
                  id={`faq-btn-${i}`}
                  className="w-full flex items-start justify-between gap-4 p-6 text-left hover:bg-white/3 transition-colors"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                >
                  <span className="text-sm font-semibold text-white leading-snug">
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="shrink-0 mt-0.5 text-gold"
                    aria-hidden="true"
                  >
                    <ChevronDown size={18} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${i}`}
                      role="region"
                      aria-labelledby={`faq-btn-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeOut' as const }}
                      style={{ overflow: "hidden" }}
                    >
                      <div className="px-6 pb-6 border-t border-white/6 pt-4">
                        <p className="text-sm text-text-secondary leading-relaxed">
                          {item.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
