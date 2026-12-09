"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_QUICK_LINKS, Locale } from "@/data/homeData";

interface AboutLinksProps {
  locale: Locale;
}

const MM_EASE = [0.22, 0.61, 0.36, 1] as const;

export default function AboutLinks({ locale }: AboutLinksProps) {
  const pills = ABOUT_QUICK_LINKS[locale];

  return (
    <section
      aria-label="About Quick Links"
      className="px-3 sm:px-5 pt-4 pb-8 bg-pcbs-cream"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: MM_EASE }}
        className="mx-auto max-w-[1440px] rounded-2xl bg-white border border-pcbs-ink/8 px-5 sm:px-8 lg:px-12 py-6 sm:py-7"
      >
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {pills.map((pill, idx) => (
            <motion.a
              key={pill.label}
              href={pill.href}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.45,
                delay: idx * 0.04,
                ease: MM_EASE,
              }}
              whileHover={{ y: -2 }}
              className="group inline-flex items-center gap-2 rounded-full border border-pcbs-ink/15 bg-pcbs-cream/70 px-4 sm:px-5 py-2.5 text-xs sm:text-[13px] font-semibold tracking-wide text-pcbs-ink hover:border-pcbs-ink hover:bg-pcbs-yellow transition-all duration-300"
            >
              <span>{pill.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-pcbs-muted group-hover:text-pcbs-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5 rtl:-scale-x-100" />
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
