"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BRAND_ASSETS, CAREER_BANNER, Locale } from "@/data/homeData";

interface CareerBannerProps {
  locale: Locale;
}

const MM_EASE = [0.22, 0.61, 0.36, 1] as const;

export default function CareerBanner({ locale }: CareerBannerProps) {
  return (
    <section
      id="career"
      className="px-3 sm:px-5 pb-8 bg-pcbs-cream"
    >
      <div className="relative mx-auto max-w-[1440px] min-h-[460px] sm:min-h-[540px] rounded-2xl overflow-hidden bg-pcbs-dark flex items-end">
        {/* Background Image */}
        <motion.img
          src={BRAND_ASSETS.careerBg}
          alt={CAREER_BANNER.heading[locale]}
          initial={{ scale: 1.06 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.1, ease: MM_EASE }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-pcbs-dark/90 via-pcbs-dark/55 to-pcbs-dark/35" />

        {/* Content Overlay */}
        <div className="relative z-10 w-full px-6 sm:px-12 lg:px-16 py-12 sm:py-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: MM_EASE }}
            className="max-w-2xl text-start"
          >
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-pcbs-yellow mb-3">
              {CAREER_BANNER.eyebrow[locale]}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-white leading-[1.16] tracking-tight">
              {CAREER_BANNER.heading[locale]}
            </h2>
          </motion.div>

          {/* Signature Circular Yellow CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1, ease: MM_EASE }}
            className="shrink-0"
          >
            <motion.a
              href={CAREER_BANNER.ctaHref[locale]}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex flex-col items-center justify-center w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-pcbs-yellow text-pcbs-ink text-center px-5 shadow-[0_18px_40px_rgba(0,0,0,0.3)] hover:bg-pcbs-yellow-hover transition-colors duration-300"
            >
              <span className="text-sm sm:text-base font-bold leading-snug">
                {CAREER_BANNER.ctaLabel[locale]}
              </span>
              <ArrowUpRight className="w-5 h-5 mt-2 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5 rtl:-scale-x-100" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
