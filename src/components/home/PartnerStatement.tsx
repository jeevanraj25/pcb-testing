"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Locale, PARTNER_STATEMENT } from "@/data/homeData";

interface PartnerStatementProps {
  locale: Locale;
}

const MM_EASE = [0.22, 0.61, 0.36, 1] as const;

export default function PartnerStatement({ locale }: PartnerStatementProps) {
  return (
    <section className="relative z-10 -mt-14 sm:-mt-20 px-3 sm:px-5 bg-transparent">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: MM_EASE }}
        className="mx-auto max-w-[1440px] rounded-2xl bg-white border border-pcbs-ink/10 shadow-[0_20px_60px_rgba(24,24,24,0.06)] px-6 sm:px-12 lg:px-20 py-14 sm:py-20"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-14">
          <div className="max-w-4xl text-start">
            <span className="inline-flex items-center rounded-full bg-pcbs-yellow px-4 py-1 text-xs sm:text-sm font-bold tracking-wider text-pcbs-ink mb-5">
              {PARTNER_STATEMENT.brand}
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-bold text-pcbs-ink leading-[1.22] tracking-tight">
              <span className="text-pcbs-ink">{PARTNER_STATEMENT.brand} </span>
              {PARTNER_STATEMENT.headline[locale]}
            </h2>
          </div>

          <div className="shrink-0">
            <motion.a
              href={PARTNER_STATEMENT.ctaHref[locale]}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-3 rounded-full border border-pcbs-ink px-7 py-4 text-sm sm:text-[15px] font-semibold text-pcbs-ink hover:bg-pcbs-ink hover:text-white transition-all duration-300"
            >
              <span>{PARTNER_STATEMENT.ctaLabel[locale]}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5 rtl:-scale-x-100" />
            </motion.a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
