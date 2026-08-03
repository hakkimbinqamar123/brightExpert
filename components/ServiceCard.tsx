"use client";

import { motion } from "framer-motion";
import {
  Building2,
  FileText,
  Calculator,
  Receipt,
  Landmark,
  ClipboardList,
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Building2,
  FileText,
  Calculator,
  Receipt,
  Landmark,
  ClipboardList,
};

interface ServiceCardProps {
  service: (typeof siteConfig.services)[number];
  index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = iconMap[service.icon] ?? Building2;

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: 'easeOut' as const,
      }}
      whileHover={{ y: -6 }}
      className="glass-card p-7 flex flex-col gap-5 group cursor-default transition-shadow duration-300 hover:shadow-[0_8px_40px_rgba(201,162,75,0.12)]"
      style={{
        borderColor: "rgba(201, 162, 75, 0.12)",
      }}
      aria-label={service.title}
    >
      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
        style={{
          background:
            "linear-gradient(135deg, rgba(201,162,75,0.15) 0%, rgba(201,162,75,0.05) 100%)",
          border: "1px solid rgba(201,162,75,0.2)",
        }}
        aria-hidden="true"
      >
        <Icon size={22} className="text-gold" />
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold font-heading text-white leading-snug">
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-text-secondary leading-relaxed flex-1">
        {service.description}
      </p>

      {/* Learn More */}
      <motion.a
        href="/contact"
        id={`service-card-${service.id}`}
        className="inline-flex items-center gap-2 text-gold text-sm font-semibold group-hover:gap-3 transition-all duration-200"
        whileHover={{ x: 2 }}
        aria-label={`Learn more about ${service.title}`}
      >
        Get Started
        <ArrowRight size={15} />
      </motion.a>
    </motion.article>
  );
}
