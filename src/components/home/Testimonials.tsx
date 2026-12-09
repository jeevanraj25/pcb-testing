"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Locale, TESTIMONIALS_CONTENT } from "@/data/homeData";

interface TestimonialsProps {
  locale: Locale;
}

const MM_EASE = [0.22, 0.61, 0.36, 1] as const;

export default function Testimonials({ locale }: TestimonialsProps) {
  const visibleItems = useMemo(
    () =>
      TESTIMONIALS_CONTENT.items.filter(
        (item) => item.quote[locale].trim().length > 0
      ),
    [locale]
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const safeIndex = activeIndex < visibleItems.length ? activeIndex : 0;
  const activeTestimonial = visibleItems[safeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? visibleItems.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % visibleItems.length);
  };

  return (
    <section className="px-3 sm:px-5 pb-8 bg-pcbs-cream">
      <div className="mx-auto max-w-[1440px] rounded-2xl bg-pcbs-sand border border-pcbs-ink/8 px-6 sm:px-12 lg:px-16 py-14 sm:py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: MM_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-pcbs-ink/12"
        >
          <div className="max-w-2xl text-start">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-pcbs-ink tracking-tight leading-[1.15]">
              {TESTIMONIALS_CONTENT.heading[locale]}
            </h2>
            <p className="mt-3 text-base text-pcbs-muted leading-relaxed">
              {TESTIMONIALS_CONTENT.subtitle[locale]}
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Testimonial"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white border border-pcbs-ink/20 text-pcbs-ink hover:bg-pcbs-ink hover:text-white hover:border-pcbs-ink transition-all duration-300 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next Testimonial"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white border border-pcbs-ink/20 text-pcbs-ink hover:bg-pcbs-ink hover:text-white hover:border-pcbs-ink transition-all duration-300 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </motion.div>

        {/* Active Quote Card */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="rounded-2xl bg-white border border-pcbs-ink/8 p-7 sm:p-10 min-h-[210px] flex flex-col justify-center text-start">
              <Quote className="w-8 h-8 text-pcbs-yellow mb-4" />
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={`${locale}-${activeTestimonial.id}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: MM_EASE }}
                  className="text-lg sm:text-2xl font-medium text-pcbs-ink leading-relaxed"
                >
                  {activeTestimonial.quote[locale]}
                </motion.blockquote>
              </AnimatePresence>
            </div>
          </div>

          {/* Avatar Selector */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-5">
            <div className="flex flex-wrap items-center gap-3">
              {visibleItems.map((item, idx) => {
                const isSelected = idx === safeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={item.name}
                    className={`relative rounded-full p-0.5 transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "ring-2 ring-pcbs-yellow scale-110"
                        : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border border-pcbs-ink/10"
                    />
                  </button>
                );
              })}
            </div>
            <p className="text-xs font-mono tracking-widest text-pcbs-muted">
              {String(safeIndex + 1).padStart(2, "0")} /{" "}
              {String(visibleItems.length).padStart(2, "0")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
