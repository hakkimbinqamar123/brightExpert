"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Loader2 } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

type FormState = "idle" | "submitting" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const initialForm: FormData = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [status, setStatus] = useState<FormState>("idle");

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    if (!form.service) newErrors.service = "Please select a service";
    if (!form.message.trim()) newErrors.message = "Message is required";
    else if (form.message.trim().length < 20)
      newErrors.message = "Message must be at least 20 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    // Simulate async submission
    await new Promise((r) => setTimeout(r, 1800));
    setStatus("success");
    setForm(initialForm);
  };

  const inputBase =
    "w-full bg-charcoal-light border rounded-lg px-4 py-3 text-sm text-text-primary placeholder-text-muted transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/50";
  const inputNormal = `${inputBase} border-white/10`;
  const inputError = `${inputBase} border-red-500/50 bg-red-500/5`;

  if (status === "success") {
    return (
      <motion.div
        className="glass-card p-10 flex flex-col items-center justify-center text-center gap-5 min-h-80"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        role="status"
        aria-live="polite"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.2 }}
        >
          <CheckCircle2 size={56} className="text-gold" />
        </motion.div>
        <h3 className="text-xl font-bold font-heading text-white">
          Message Received!
        </h3>
        <p className="text-text-secondary text-sm max-w-xs leading-relaxed">
          Thank you for reaching out. A member of our team will contact you within
          one business day.
        </p>
        <button
          onClick={() => setStatus("idle")}
          id="contact-form-reset"
          className="text-gold text-sm font-semibold hover:underline mt-2"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-card p-8 space-y-5"
      noValidate
      aria-label="Contact form"
    >
      <h2 className="text-xl font-bold font-heading text-white mb-2">
        Send Us a Message
      </h2>

      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
            Full Name <span className="text-gold" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={errors.name ? inputError : inputNormal}
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="text-red-400 text-xs mt-1" role="alert">{errors.name}</p>
          )}
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
            Email <span className="text-gold" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            placeholder="your@email.com"
            className={errors.email ? inputError : inputNormal}
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="text-red-400 text-xs mt-1" role="alert">{errors.email}</p>
          )}
        </div>
      </div>

      {/* Phone + Service */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-phone" className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
            Phone <span className="text-gold" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+971 50 000 0000"
            className={errors.phone ? inputError : inputNormal}
            aria-required="true"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone && (
            <p id="phone-error" className="text-red-400 text-xs mt-1" role="alert">{errors.phone}</p>
          )}
        </div>
        <div>
          <label htmlFor="contact-service" className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
            Service Interested In <span className="text-gold" aria-hidden="true">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            value={form.service}
            onChange={handleChange}
            className={`${errors.service ? inputError : inputNormal} cursor-pointer`}
            style={{ appearance: "none" }}
            aria-required="true"
            aria-invalid={!!errors.service}
            aria-describedby={errors.service ? "service-error" : undefined}
          >
            <option value="" disabled>Select a service...</option>
            {siteConfig.services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
            <option value="other">Other / Not Sure</option>
          </select>
          {errors.service && (
            <p id="service-error" className="text-red-400 text-xs mt-1" role="alert">{errors.service}</p>
          )}
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
          Message <span className="text-gold" aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your business goals and any questions you have..."
          className={`${errors.message ? inputError : inputNormal} resize-none`}
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p id="message-error" className="text-red-400 text-xs mt-1" role="alert">{errors.message}</p>
        )}
      </div>

      {/* Submit */}
      <motion.button
        type="submit"
        id="contact-form-submit"
        disabled={status === "submitting"}
        className="btn-gold text-navy font-semibold px-7 py-3.5 rounded-lg inline-flex items-center gap-2 text-sm w-full justify-center disabled:opacity-70 disabled:cursor-not-allowed"
        whileHover={status !== "submitting" ? { y: -2 } : {}}
        whileTap={status !== "submitting" ? { y: 0, scale: 0.98 } : {}}
        aria-live="polite"
      >
        {status === "submitting" ? (
          <>
            <Loader2 size={17} className="animate-spin" aria-hidden="true" />
            Sending...
          </>
        ) : (
          <>
            <Send size={17} aria-hidden="true" />
            Send Message
          </>
        )}
      </motion.button>

      <p className="text-xs text-text-muted text-center">
        We typically respond within 1 business day.
      </p>
    </form>
  );
}
