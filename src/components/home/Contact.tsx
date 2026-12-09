"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  MapPin,
  Clock,
  Navigation,
  Mail,
  ArrowUpRight,
  Send,
  CheckCircle2,
} from "lucide-react";
import { CONTACT_CONTENT, ContactInfoItem, Locale } from "@/data/homeData";

interface ContactProps {
  locale: Locale;
}

const MM_EASE = [0.22, 0.61, 0.36, 1] as const;

function InfoIcon({ type }: { type: ContactInfoItem["icon"] }) {
  const cls = "w-4 h-4 text-pcbs-yellow shrink-0";
  switch (type) {
    case "phone":
      return <Phone className={cls} />;
    case "mapPin":
      return <MapPin className={cls} />;
    case "clock":
      return <Clock className={cls} />;
    case "navigation":
      return <Navigation className={cls} />;
    case "mail":
      return <Mail className={cls} />;
  }
}

export default function Contact({ locale }: ContactProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFullName("");
    setEmail("");
    setPhone("");
    setMessage("");
  };

  return (
    <section
      id="contact"
      className="px-3 sm:px-5 pb-0 bg-pcbs-cream"
    >
      <div className="mx-auto max-w-[1440px] rounded-t-2xl bg-pcbs-dark bg-architectural-grid text-white px-6 sm:px-12 lg:px-16 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: MM_EASE }}
            className="lg:col-span-5 text-start"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-white">
              {CONTACT_CONTENT.heading[locale]}
            </h2>
            <p className="mt-4 text-base text-pcbs-silver leading-relaxed">
              {CONTACT_CONTENT.subtitle[locale]}
            </p>

            {/* Contact Detail Rows */}
            <div className="mt-10 divide-y divide-white/10 border-t border-b border-white/10">
              {CONTACT_CONTENT.infoItems.map((item) => (
                <div
                  key={item.id}
                  className="py-4 flex items-start gap-3.5"
                >
                  <div className="mt-0.5 w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <InfoIcon type={item.icon} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-white/90">
                      {item.label[locale]}
                    </h3>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className="group mt-1 inline-flex items-center gap-1.5 text-sm sm:text-[15px] text-white/70 hover:text-pcbs-yellow transition-colors break-words"
                      >
                        <span dir={item.id === "phone" ? "ltr" : undefined}>
                          {item.value[locale]}
                        </span>
                        {item.external && (
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
                        )}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm sm:text-[15px] text-white/70">
                        {item.value[locale]}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Icons */}
            <div className="mt-8 flex items-center gap-3">
              {CONTACT_CONTENT.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-pcbs-yellow hover:border-pcbs-yellow flex items-center justify-center transition-all duration-300 group"
                >
                  <img
                    src={social.icon}
                    alt={social.name}
                    className="w-4 h-4 object-contain brightness-0 invert group-hover:invert-0 transition-all"
                  />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Elevated Form Card (Modern Mills Pill Inputs) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08, ease: MM_EASE }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl bg-pcbs-card-dark border border-white/10 p-6 sm:p-10 text-start">
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                {CONTACT_CONTENT.form.title[locale]}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-white/70 leading-relaxed">
                {CONTACT_CONTENT.form.description[locale]}
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-white/90 mb-2 ps-2">
                      {CONTACT_CONTENT.form.fields.fullName.label[locale]}
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={
                        CONTACT_CONTENT.form.fields.fullName.placeholder[locale]
                      }
                      className="w-full h-13 rounded-full bg-pcbs-muted/60 border border-white/15 px-5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-pcbs-yellow transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-white/90 mb-2 ps-2">
                      {CONTACT_CONTENT.form.fields.phone.label[locale]} *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={
                        CONTACT_CONTENT.form.fields.phone.placeholder[locale]
                      }
                      className="w-full h-13 rounded-full bg-pcbs-muted/60 border border-white/15 px-5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-pcbs-yellow transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/90 mb-2 ps-2">
                    {CONTACT_CONTENT.form.fields.email.label[locale]} *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={
                      CONTACT_CONTENT.form.fields.email.placeholder[locale]
                    }
                    className="w-full h-13 rounded-full bg-pcbs-muted/60 border border-white/15 px-5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-pcbs-yellow transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/90 mb-2 ps-2">
                    {CONTACT_CONTENT.form.fields.message.label[locale]}
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      CONTACT_CONTENT.form.fields.message.placeholder[locale]
                    }
                    className="w-full rounded-2xl bg-pcbs-muted/60 border border-white/15 px-5 py-4 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-pcbs-yellow transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <motion.button
                    type="submit"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="group inline-flex items-center justify-center gap-2.5 h-13 px-8 rounded-full bg-pcbs-yellow text-pcbs-ink text-sm font-bold hover:bg-pcbs-yellow-hover transition-colors duration-300 cursor-pointer"
                  >
                    <span>{CONTACT_CONTENT.form.submitLabel[locale]}</span>
                    <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 rtl:-scale-x-100" />
                  </motion.button>

                  {submitted && (
                    <div className="inline-flex items-center gap-2 text-sm text-pcbs-yellow">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>
                        {CONTACT_CONTENT.form.submittedFeedback[locale]}
                      </span>
                    </div>
                  )}
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
