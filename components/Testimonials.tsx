"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: "t1",
    name: "Omar Al-Farsi",
    company: "TechFlow Solutions FZE",
    quote:
      "Bright Expert made our free zone setup completely stress-free. From documentation to license approval, everything was handled professionally. We were operational in under two weeks.",
    rating: 5,
    location: "Dubai, UAE",
  },
  {
    id: "t2",
    name: "Priya Sharma",
    company: "Global Imports DMCC",
    quote:
      "I'd tried navigating the mainland company formation process alone and got overwhelmed. Bright Expert stepped in and had us set up in record time. Transparent pricing, zero surprises.",
    rating: 5,
    location: "Mumbai → Dubai",
  },
  {
    id: "t3",
    name: "James Thornton",
    company: "Pinnacle Consulting LLC",
    quote:
      "The VAT registration support was invaluable. Clear guidance, fast communication, and they handled all the FTA correspondence. I wouldn't trust anyone else with my business setup needs.",
    rating: 5,
    location: "London → Dubai",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div
      className="flex gap-0.5"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? "text-gold fill-gold" : "text-text-muted"}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      className="section-py"
      style={{ background: "linear-gradient(180deg, #111827 0%, #0b1220 100%)" }}
      aria-label="Client testimonials"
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
              Testimonials
            </span>
            <div className="h-px w-8 bg-gold" aria-hidden="true" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-white mb-4">
            What Our Clients{" "}
            <span className="text-gold-gradient">Say About Us</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-base">
            Real results from real entrepreneurs who chose Bright Expert as
            their UAE business partner.
          </p>
        </motion.div>

        {/* Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          role="list"
          aria-label="Client testimonials"
        >
          {testimonials.map((t, i) => (
            <motion.article
              key={t.id}
              role="listitem"
              className="glass-card p-7 flex flex-col gap-5 relative"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.12,
                ease: 'easeOut' as const,
              }}
              aria-label={`Testimonial from ${t.name}`}
            >
              {/* Quote mark decoration */}
              <span
                className="absolute top-5 right-6 text-5xl font-serif text-gold/10 leading-none select-none"
                aria-hidden="true"
              >
                "
              </span>

              <StarRating rating={t.rating} />

              <blockquote className="text-sm text-text-secondary leading-relaxed italic flex-1">
                "{t.quote}"
              </blockquote>

              <div className="flex items-center gap-3 pt-3 border-t border-white/8">
                {/* Avatar placeholder */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold font-heading text-navy shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, #c9a24b, #e0be7a)",
                  }}
                  aria-hidden="true"
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-text-muted">
                    {t.company} · {t.location}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
