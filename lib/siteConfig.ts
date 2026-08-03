// ============================================================
// Bright Expert — Site Configuration
// Edit this file to update contact details, services, and links
// across the entire website without touching individual components.
// ============================================================

export const siteConfig = {
  name: "Bright Expert",
  tagline: "Building Businesses. Bright Futures.",
  taglineAlt: "Your Trusted Partner for Business Success in the UAE",
  description:
    "Bright Expert is a UAE-based private business consultancy specialising in company formation, trade licensing, VAT registration, corporate tax, and PRO services for mainland and free zone businesses.",
  url: "https://brightexpert.ae",

  // ── Contact ────────────────────────────────────────────────
  contact: {
    phone: "+971 50 000 0000",
    phoneHref: "tel:+971500000000",
    email: "info@brightexpert.ae",
    emailHref: "mailto:info@brightexpert.ae",
    address: "Office 1204, Aspect Tower, Business Bay, Dubai, UAE",
    workingHours: "Monday – Friday: 9:00 AM – 6:00 PM GST",
    whatsapp: "https://wa.me/971500000000",
  },

  // ── Social Links ───────────────────────────────────────────
  social: {
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    twitter: "https://twitter.com",
  },

  // ── Services ───────────────────────────────────────────────
  services: [
    {
      id: "company-formation",
      title: "Company Formation",
      shortTitle: "Company Formation",
      icon: "Building2",
      description:
        "Mainland, free zone, and offshore company formation guidance tailored to your business activity and goals.",
      image: "/images/service-handshake.jpg",
    },
    {
      id: "trade-license",
      title: "Trade License Assistance",
      shortTitle: "Trade License",
      icon: "FileText",
      description:
        "Expert help selecting and processing the right trade license for your specific business activity.",
      image: "/images/service-trade-license.jpg",
    },
    {
      id: "vat-registration",
      title: "VAT Registration Assistance",
      shortTitle: "VAT Registration",
      icon: "Calculator",
      description:
        "Individual and business VAT registration with the Federal Tax Authority, handled seamlessly.",
      image: "/images/service-vat-finance.jpg",
    },
    {
      id: "corporate-tax",
      title: "Corporate Tax Registration",
      shortTitle: "Corporate Tax",
      icon: "Receipt",
      description:
        "Corporate tax registration and ongoing compliance support to keep your business fully compliant.",
      image: "/images/service-vat-finance.jpg",
    },
    {
      id: "bank-account",
      title: "Bank Account Opening",
      shortTitle: "Bank Account",
      icon: "Landmark",
      description:
        "Comprehensive guidance and document support for UAE corporate bank account applications.",
      image: "/images/service-bank.jpg",
    },
    {
      id: "pro-services",
      title: "PRO Services Coordination",
      shortTitle: "PRO Services",
      icon: "ClipboardList",
      description:
        "Government liaison, visa processing coordination, document clearing, and renewals handled for you.",
      image: "/images/service-pro.jpg",
    },
  ],

  // ── Stats ─────────────────────────────────────────────────
  stats: [
    { value: 500, suffix: "+", label: "Businesses Setup" },
    { value: 98, suffix: "%", label: "Client Satisfaction" },
    { value: 10, suffix: "+", label: "Years Combined Expertise" },
    { value: 6, suffix: "", label: "Core Services" },
  ],

  // ── Legal ─────────────────────────────────────────────────
  disclaimer:
    "Bright Expert is a private consultancy and is not affiliated with, endorsed by, or connected to any UAE government authority. We provide advisory and documentation support services only.",

  // ── FAQ ───────────────────────────────────────────────────
  faq: [
    {
      q: "How long does company formation in the UAE typically take?",
      a: "Timelines vary by jurisdiction and license type. Free zone companies can often be set up within 3–7 working days, while mainland setups may take 2–4 weeks depending on the authority and documentation.",
    },
    {
      q: "Do I need to be physically present in Dubai to set up a company?",
      a: "In many cases, no. We assist clients worldwide with remote company formation. Certain steps (like bank account opening) may require a visit, but we guide you through every option.",
    },
    {
      q: "What is the threshold for VAT registration in the UAE?",
      a: "Businesses with taxable supplies exceeding AED 375,000 per year are required to register for VAT. Voluntary registration is available from AED 187,500. We handle the full FTA registration process.",
    },
    {
      q: "What documents are required to open a corporate bank account?",
      a: "Typically: trade license, MOA/AOA, passport copies, proof of address, business plan, and bank application forms. Requirements vary by bank; we prepare and review your full document pack.",
    },
    {
      q: "Is corporate tax applicable to all businesses in the UAE?",
      a: "The UAE Corporate Tax applies to businesses earning above AED 375,000 net profit annually. Free zone businesses may qualify for preferential rates on qualifying income. We advise on your specific situation.",
    },
  ],
} as const;

export type Service = (typeof siteConfig.services)[number];
export type Stat = (typeof siteConfig.stats)[number];
