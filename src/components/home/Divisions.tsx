"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DIVISIONS_CONTENT, Locale } from "@/data/homeData";

interface DivisionsProps {
  locale: Locale;
}

const MM_EASE = [0.22, 0.61, 0.36, 1] as const;

export default function Divisions({ locale }: DivisionsProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const activeItem =
    activeIdx !== null ? DIVISIONS_CONTENT.items[activeIdx] : null;
  const previewImage = activeItem
    ? activeItem.image[locale]
    : DIVISIONS_CONTENT.defaultPreview.image[locale];
  const previewTitle = activeItem
    ? activeItem.title[locale]
    : DIVISIONS_CONTENT.defaultPreview.title[locale];
  const previewDesc = activeItem
    ? activeItem.description[locale]
    : DIVISIONS_CONTENT.defaultPreview.description[locale];

  return (
    <section
      id="divisions"
      className="px-3 sm:px-5 bg-pcbs-cream"
    >
      <div className="mx-auto max-w-[1440px] rounded-2xl bg-pcbs-dark bg-architectural-grid text-white px-6 sm:px-10 lg:px-16 pt-14 sm:pt-20 pb-24 sm:pb-32">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: MM_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 sm:pb-12 border-b border-white/10"
        >
          <div className="max-w-3xl text-start">
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.15] tracking-tight text-white">
              {DIVISIONS_CONTENT.headingPrefix[locale]}{" "}
              <span className="text-pcbs-yellow">
                {DIVISIONS_CONTENT.headingHighlight[locale]}
              </span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-pcbs-silver">
              {DIVISIONS_CONTENT.subtitle[locale]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <motion.a
              href={DIVISIONS_CONTENT.cta.href[locale]}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-pcbs-yellow text-pcbs-ink px-6 py-3.5 text-sm font-semibold hover:bg-pcbs-yellow-hover transition-colors duration-300"
            >
              <span>{DIVISIONS_CONTENT.cta.label[locale]}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5 rtl:-scale-x-100" />
            </motion.a>

            {locale === "ar" && (
              <motion.a
                href={DIVISIONS_CONTENT.extraArButton.href}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 text-white px-6 py-3.5 text-sm font-semibold hover:bg-white hover:text-pcbs-ink transition-colors duration-300"
              >
                <span>{DIVISIONS_CONTENT.extraArButton.label}</span>
              </motion.a>
            )}
          </div>
        </motion.div>

        {/* Modern Mills 50/50 Split: Preview Card + Interactive Division List */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Preview Visual Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: MM_EASE }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-2xl overflow-hidden bg-pcbs-surface border border-white/10 aspect-[4/3]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={previewImage}
                  src={previewImage}
                  alt={previewTitle}
                  initial={{ opacity: 0.25, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.45, ease: MM_EASE }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-pcbs-dark/95 via-pcbs-dark/35 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-start">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={previewTitle}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: MM_EASE }}
                  >
                    <span className="inline-block text-xs font-mono tracking-widest text-pcbs-yellow mb-2">
                      {activeItem ? activeItem.badge : "[00]"}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                      {previewTitle}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
                      {previewDesc}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Interactive Division Rows */}
          <div className="lg:col-span-6 flex flex-col divide-y divide-white/10 border-t border-b border-white/10">
            {DIVISIONS_CONTENT.items.map((item, idx) => {
              const isActive = activeIdx === idx;
              return (
                <motion.button
                  key={item.badge}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  initial={{ opacity: 0, x: locale === "ar" ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: MM_EASE,
                  }}
                  className={`group w-full text-start py-6 sm:py-7 px-4 sm:px-6 transition-all duration-300 cursor-pointer flex items-start justify-between gap-4 ${
                    isActive
                      ? "bg-white/[0.06]"
                      : "hover:bg-white/[0.03]"
                  }`}
                >
                  <div className="flex items-start gap-4 sm:gap-6">
                    <span
                      className={`font-mono text-sm sm:text-base font-semibold pt-1 transition-colors duration-300 ${
                        isActive
                          ? "text-pcbs-yellow"
                          : "text-pcbs-muted group-hover:text-pcbs-yellow"
                      }`}
                    >
                      {item.badge}
                    </span>
                    <div>
                      <h3
                        className={`text-xl sm:text-2xl font-bold transition-colors duration-300 ${
                          isActive
                            ? "text-white"
                            : "text-white/60 group-hover:text-white"
                        }`}
                      >
                        {item.title[locale]}
                      </h3>
                      <p
                        className={`mt-2 text-sm leading-relaxed transition-colors duration-300 ${
                          isActive
                            ? "text-white/80"
                            : "text-pcbs-silver/70 group-hover:text-white/75"
                        }`}
                      >
                        {item.description[locale]}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full border transition-all duration-300 mt-1 ${
                      isActive
                        ? "border-pcbs-yellow bg-pcbs-yellow text-pcbs-ink"
                        : "border-white/15 text-white/50 group-hover:border-pcbs-yellow group-hover:text-pcbs-yellow"
                    }`}
                  >
                    <ArrowRight className="w-4 h-4 rtl:rotate-180 transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
