"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import {
  BRAND_ASSETS,
  CONTACT_CONTENT,
  FOOTER_CONTENT,
  Locale,
} from "@/data/homeData";

interface FooterProps {
  locale: Locale;
}

const MM_EASE = [0.22, 0.61, 0.36, 1] as const;

export default function Footer({ locale }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-pcbs-dark text-white border-t border-white/10">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-16 pt-14 sm:pt-16 pb-10">
        {/* Top Row: Brand, Navigation Columns, Back-to-Top Wipe Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: MM_EASE }}
          className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* Brand Column */}
          <div className="md:col-span-5 text-start">
            <img
              src={BRAND_ASSETS.footerLogo}
              alt="PCBS Logo"
              className="h-10 w-auto object-contain"
            />
            <p className="mt-5 text-sm sm:text-base text-white/80 max-w-sm leading-relaxed">
              {FOOTER_CONTENT.tagline[locale]}
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {CONTACT_CONTENT.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-9 h-9 rounded-full border border-white/15 hover:border-pcbs-yellow hover:bg-pcbs-yellow flex items-center justify-center transition-all duration-300 group"
                >
                  <img
                    src={social.icon}
                    alt={social.name}
                    className="w-3.5 h-3.5 object-contain brightness-0 invert group-hover:invert-0 transition-all"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* COMPANY Column */}
          <div className="md:col-span-2 text-start">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white/95 mb-4">
              {FOOTER_CONTENT.companyHeading[locale]}
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_CONTENT.companyLinks.map((item) => (
                <li key={item.href[locale]}>
                  <a
                    href={item.href[locale]}
                    className="mm-underline text-sm text-white/75 hover:text-pcbs-yellow transition-colors"
                  >
                    {item.label[locale]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ABOUT Column */}
          <div className="md:col-span-2 text-start">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white/95 mb-4">
              {FOOTER_CONTENT.aboutHeading[locale]}
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_CONTENT.aboutLinks.map((item) => (
                <li key={item.href[locale]}>
                  <a
                    href={item.href[locale]}
                    className="mm-underline text-sm text-white/75 hover:text-pcbs-yellow transition-colors"
                  >
                    {item.label[locale]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Modern Mills-Inspired Back to Top Block with Bottom-Up Yellow Fill */}
          <div className="md:col-span-3 flex md:justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="group relative overflow-hidden rounded-xl bg-white/8 border border-white/12 px-6 py-5 w-full md:w-48 flex flex-col items-center justify-center gap-2 text-white hover:text-pcbs-ink transition-colors duration-400 cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-pcbs-yellow origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-400 ease-[cubic-bezier(0.22,0.61,0.36,1)]"
              />
              <ArrowUp className="relative z-10 w-5 h-5 transition-transform duration-300 group-hover:-translate-y-1" />
              <span className="relative z-10 text-xs font-semibold tracking-wide">
                {FOOTER_CONTENT.backToTop[locale]}
              </span>
            </button>
          </div>
        </motion.div>

        {/* Bottom Copyright & PUIUX Credit */}
        <div className="mt-12 pt-7 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-[13px] text-white/60">
          <p>{FOOTER_CONTENT.copyright[locale]}</p>

          <a
            href="https://puiux.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 text-white/70 hover:text-white transition-colors"
          >
            <span>{FOOTER_CONTENT.siteBy[locale]}</span>
            <img
              src={BRAND_ASSETS.puiuxLogo}
              alt="PUIUX LOGO"
              className="h-4 w-auto object-contain invert opacity-85"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
