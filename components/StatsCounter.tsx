"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";

interface StatItemProps {
  value: number;
  suffix: string;
  label: string;
  index: number;
}

function StatItem({ value, suffix, label, index }: StatItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const steps = 60;
    const stepValue = value / steps;
    let current = 0;
    const delay = index * 200;

    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        current += stepValue;
        if (current >= value) {
          setCount(value);
          clearInterval(interval);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [isInView, value, index]);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center text-center px-4"
      role="group"
      aria-label={`${value}${suffix} ${label}`}
    >
      <div className="flex items-end gap-0.5 mb-1">
        <span
          className="text-4xl md:text-5xl font-extrabold font-heading text-gold-gradient tabular-nums"
          aria-live="polite"
        >
          {count}
        </span>
        <span className="text-3xl font-extrabold text-gold pb-1">{suffix}</span>
      </div>
      <p className="text-sm text-text-secondary font-medium tracking-wide">
        {label}
      </p>
    </div>
  );
}

export default function StatsCounter() {
  return (
    <div
      className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8"
      role="region"
      aria-label="Company statistics"
    >
      {siteConfig.stats.map((stat, i) => (
        <StatItem
          key={stat.label}
          value={stat.value}
          suffix={stat.suffix}
          label={stat.label}
          index={i}
        />
      ))}
    </div>
  );
}
