import Link from "next/link";
import { Phone, Mail, MapPin, Globe, Share2, MessageSquare, Send } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="bg-charcoal border-t border-gold/10"
      role="contentinfo"
      aria-label="Site footer"
    >
      {/* Main Footer Grid */}
      <div className="container-site py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4" aria-label="Bright Expert home">
              <div className="flex flex-col leading-none">
                <span className="text-2xl font-extrabold tracking-tight text-white font-heading">
                  Bright{" "}
                  <span className="text-gold-gradient">Expert</span>
                </span>
                <span className="text-[10px] text-text-secondary tracking-widest uppercase font-body mt-0.5">
                  UAE Business Consultancy
                </span>
              </div>
            </Link>
            <p className="text-text-secondary text-sm leading-relaxed mb-5">
              {siteConfig.taglineAlt}
            </p>
            {/* Social Icons */}
            <div className="flex gap-3" aria-label="Social media links">
              <a
                href={siteConfig.social.linkedin}
                id="footer-linkedin"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg border border-gold/20 flex items-center justify-center text-text-secondary hover:text-gold hover:border-gold/50 transition-all"
              >
                <Globe size={16} />
              </a>
              <a
                href={siteConfig.social.instagram}
                id="footer-instagram"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg border border-gold/20 flex items-center justify-center text-text-secondary hover:text-gold hover:border-gold/50 transition-all"
              >
                <Share2 size={16} />
              </a>
              <a
                href={siteConfig.social.facebook}
                id="footer-facebook"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg border border-gold/20 flex items-center justify-center text-text-secondary hover:text-gold hover:border-gold/50 transition-all"
              >
                <MessageSquare size={16} />
              </a>
              <a
                href={siteConfig.social.twitter}
                id="footer-twitter"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
                className="w-9 h-9 rounded-lg border border-gold/20 flex items-center justify-center text-text-secondary hover:text-gold hover:border-gold/50 transition-all"
              >
                <Send size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-widest mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3" role="list">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    id={`footer-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-sm text-text-secondary hover:text-gold transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold/40 group-hover:bg-gold transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-widest mb-5">
              Our Services
            </h3>
            <ul className="space-y-3" role="list">
              {siteConfig.services.map((service) => (
                <li key={service.id}>
                  <Link
                    href="/contact"
                    id={`footer-service-${service.id}`}
                    className="text-sm text-text-secondary hover:text-gold transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold/40 group-hover:bg-gold transition-colors" />
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-widest mb-5">
              Contact Us
            </h3>
            <ul className="space-y-4" role="list">
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  id="footer-phone"
                  className="flex gap-3 text-sm text-text-secondary hover:text-gold transition-colors group"
                  aria-label="Phone number"
                >
                  <Phone size={16} className="mt-0.5 shrink-0 text-gold/60 group-hover:text-gold" />
                  <span>{siteConfig.contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  id="footer-email"
                  className="flex gap-3 text-sm text-text-secondary hover:text-gold transition-colors group"
                  aria-label="Email address"
                >
                  <Mail size={16} className="mt-0.5 shrink-0 text-gold/60 group-hover:text-gold" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
              <li>
                <div className="flex gap-3 text-sm text-text-secondary" aria-label="Office address">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-gold/60" />
                  <span>{siteConfig.contact.address}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gold/10">
        <div className="container-site py-5">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <p className="text-xs text-text-muted">
              © {year} Bright Expert. All rights reserved.
            </p>
            <p className="text-xs text-text-muted max-w-xl text-left md:text-right leading-relaxed">
              {siteConfig.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
