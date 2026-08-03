"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ReactNode } from "react";

interface GoldButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  id?: string;
}

const sizeClasses = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3.5 text-sm",
  lg: "px-9 py-4 text-base",
};

export default function GoldButton({
  children,
  href,
  onClick,
  variant = "solid",
  size = "md",
  className = "",
  type = "button",
  disabled = false,
  id,
}: GoldButtonProps) {
  const baseClasses = `
    inline-flex items-center justify-center gap-2 font-semibold rounded-lg
    transition-all duration-300 cursor-pointer select-none
    focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy
    disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
    ${sizeClasses[size]}
    ${
      variant === "solid"
        ? "btn-gold text-navy shadow-gold"
        : "border-2 border-gold text-gold hover:bg-gold hover:text-navy hover:shadow-gold"
    }
    ${className}
  `;

  const motionProps = {
    whileHover: disabled ? {} : { y: -2, scale: 1.02 },
    whileTap: disabled ? {} : { y: 0, scale: 0.98 },
    transition: { duration: 0.2 },
  };

  if (href) {
    return (
      <motion.div {...motionProps} style={{ display: "inline-block" }}>
        <Link href={href} className={baseClasses} id={id}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      {...motionProps}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
      id={id}
    >
      {children}
    </motion.button>
  );
}
