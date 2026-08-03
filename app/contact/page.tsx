import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import FAQAccordion from "@/components/FAQAccordion";
import { siteConfig } from "@/lib/siteConfig";
import { Phone, Mail, MapPin, Clock, Globe, Share2, MessageSquare, Send } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Bright Expert for a free consultation on UAE company formation, trade licensing, VAT registration, and more.",
  openGraph: {
    title: "Contact Bright Expert — Free Business Setup Consultation",
    description:
      "Book your free consultation with our UAE business setup experts. We respond within 1 business day.",
    images: [{ url: "/images/contact-downtown.jpg", width: 1200, height: 630 }],
  },
};

const contactCards = [
  {
    icon: Phone,
    title: "Phone",
    value: siteConfig.contact.phone,
    href: siteConfig.contact.phoneHref,
    id: "contact-info-phone",
  },
  {
    icon: Mail,
    title: "Email",
    value: siteConfig.contact.email,
    href: siteConfig.contact.emailHref,
    id: "contact-info-email",
  },
  {
    icon: MapPin,
    title: "Office Address",
    value: siteConfig.contact.address,
    href: undefined,
    id: "contact-info-address",
  },
  {
    icon: Clock,
    title: "Working Hours",
    value: siteConfig.contact.workingHours,
    href: undefined,
    id: "contact-info-hours",
  },
];

const socialLinks = [
  { icon: Globe, href: siteConfig.social.linkedin, label: "LinkedIn", id: "contact-social-linkedin" },
  { icon: Share2, href: siteConfig.social.instagram, label: "Instagram", id: "contact-social-instagram" },
  { icon: MessageSquare, href: siteConfig.social.facebook, label: "Facebook", id: "contact-social-facebook" },
  { icon: Send, href: siteConfig.social.twitter, label: "X/Twitter", id: "contact-social-twitter" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Let's Build Your Business Together"
        subtitle="Book a free consultation and let our team guide you through the UAE business setup process."
        image="/images/contact-downtown.jpg"
        imageAlt="Downtown Dubai street view at blue hour near Burj Khalifa"
      />

      {/* Main Contact Section */}
      <section className="section-py bg-navy" aria-label="Contact information and form">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
            {/* Form — 3/5 */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>

            {/* Info sidebar — 2/5 */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Heading */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-px w-8 bg-gold" aria-hidden="true" />
                  <span className="text-gold text-xs font-semibold uppercase tracking-widest">Get In Touch</span>
                </div>
                <h2 className="text-2xl font-extrabold font-heading text-white leading-tight">
                  We&apos;re Here to Help
                </h2>
                <p className="text-text-secondary text-sm mt-2 leading-relaxed">
                  Reach out via the form or contact us directly. We respond to all
                  enquiries within one business day.
                </p>
              </div>

              {/* Contact cards */}
              <div className="space-y-3" role="list" aria-label="Contact information">
                {contactCards.map((card) => {
                  const Icon = card.icon;
                  const content = (
                    <div className="glass-card p-4 flex items-start gap-4 hover:border-gold/25 transition-colors" role="listitem">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: "linear-gradient(135deg, rgba(201,162,75,0.15), rgba(201,162,75,0.05))", border: "1px solid rgba(201,162,75,0.2)" }}
                        aria-hidden="true"
                      >
                        <Icon size={17} className="text-gold" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-0.5">
                          {card.title}
                        </p>
                        <p className="text-sm text-text-primary leading-relaxed">{card.value}</p>
                      </div>
                    </div>
                  );
                  return card.href ? (
                    <a key={card.id} id={card.id} href={card.href} className="block">
                      {content}
                    </a>
                  ) : (
                    <div key={card.id} id={card.id}>
                      {content}
                    </div>
                  );
                })}
              </div>

              {/* Social icons */}
              <div>
                <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">
                  Follow Us
                </p>
                <div className="flex gap-3" aria-label="Social media links">
                  {socialLinks.map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.id}
                        id={s.id}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="w-10 h-10 rounded-lg border border-gold/20 flex items-center justify-center text-text-secondary hover:text-gold hover:border-gold/50 transition-all"
                      >
                        <Icon size={16} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Map Embed */}
      <section className="bg-charcoal" aria-label="Office location map">
        <div className="container-site py-12">
          <div className="rounded-2xl overflow-hidden border border-gold/10" style={{ height: "380px" }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.4783890625!2d55.26547547538765!3d25.18605597769154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f68286e5feef3%3A0x3ddf8a90df28d46!2sBusiness%20Bay%2C%20Dubai%20-%20UAE!5e0!3m2!1sen!2s!4v1693000000000!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.85) contrast(0.9)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Bright Expert office location — Business Bay, Dubai"
              aria-label="Map showing Bright Expert office location in Business Bay, Dubai"
            />
          </div>
        </div>
      </section>

      <FAQAccordion />
    </>
  );
}
