"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close drawer on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          backgroundColor: isScrolled
            ? "rgba(11, 18, 32, 0.92)"
            : "transparent",
          backdropFilter: isScrolled ? "blur(16px)" : "none",
          WebkitBackdropFilter: isScrolled ? "blur(16px)" : "none",
          borderBottom: isScrolled
            ? "1px solid rgba(201, 162, 75, 0.08)"
            : "none",
          boxShadow: isScrolled ? "0 2px 32px rgba(0,0,0,0.4)" : "none",
        }}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' as const }}
      >
        <div className="container-site">
          <nav
            className="flex items-center justify-between h-18 py-4"
            aria-label="Main navigation"
          >
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 group"
              aria-label="Bright Expert home"
              id="nav-logo"
            >
              <div className="flex flex-col leading-none">
                <span className="text-xl font-extrabold tracking-tight text-white font-heading">
                  Bright{" "}
                  <span className="text-gold-gradient">Expert</span>
                </span>
                <span className="text-[10px] text-text-secondary tracking-widest uppercase font-body">
                  UAE Business Consultancy
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <ul
              className="hidden md:flex items-center gap-8"
              role="list"
            >
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      id={`nav-${link.label.toLowerCase()}`}
                      className={`relative text-sm font-medium transition-colors duration-200 py-1
                        ${
                          isActive
                            ? "text-gold"
                            : "text-text-primary hover:text-gold"
                        }
                      `}
                    >
                      {link.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-indicator"
                          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gold rounded-full"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href={siteConfig.contact.phoneHref}
                id="nav-phone"
                className="flex items-center gap-2 text-sm text-text-secondary hover:text-gold transition-colors"
                aria-label="Call us"
              >
                <Phone size={15} />
                <span>{siteConfig.contact.phone}</span>
              </a>
              <Link
                href="/contact"
                id="nav-cta"
                className="btn-gold text-navy text-sm font-semibold px-5 py-2.5 rounded-lg inline-flex items-center"
              >
                Book Free Consultation
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden p-2 text-text-primary hover:text-gold transition-colors"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label={isMobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-nav"
              id="nav-hamburger"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isMobileOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={24} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={24} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              aria-hidden="true"
            />
            {/* Drawer */}
            <motion.div
              id="mobile-nav"
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-charcoal border-l border-gold/10 md:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div className="flex flex-col h-full p-6">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-lg font-extrabold text-white font-heading">
                    Bright <span className="text-gold-gradient">Expert</span>
                  </span>
                  <button
                    onClick={() => setIsMobileOpen(false)}
                    className="p-1 text-text-secondary hover:text-gold transition-colors"
                    aria-label="Close menu"
                    id="mobile-nav-close"
                  >
                    <X size={20} />
                  </button>
                </div>

                <nav aria-label="Mobile navigation">
                  <ul className="flex flex-col gap-1" role="list">
                    {navLinks.map((link, i) => (
                      <motion.li
                        key={link.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 + 0.1 }}
                      >
                        <Link
                          href={link.href}
                          id={`mobile-nav-${link.label.toLowerCase()}`}
                          className={`block px-4 py-3 rounded-lg text-base font-medium transition-all
                            ${
                              pathname === link.href
                                ? "bg-gold/10 text-gold border-l-2 border-gold"
                                : "text-text-primary hover:bg-white/5 hover:text-gold"
                            }
                          `}
                        >
                          {link.label}
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                <div className="mt-auto space-y-3">
                  <a
                    href={siteConfig.contact.phoneHref}
                    id="mobile-nav-phone"
                    className="flex items-center gap-2 text-sm text-text-secondary hover:text-gold transition-colors px-4"
                  >
                    <Phone size={15} />
                    {siteConfig.contact.phone}
                  </a>
                  <Link
                    href="/contact"
                    id="mobile-nav-cta"
                    className="btn-gold text-navy text-sm font-semibold px-5 py-3 rounded-lg flex items-center justify-center w-full"
                  >
                    Book Free Consultation
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
