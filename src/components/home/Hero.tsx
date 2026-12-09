"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { BRAND_ASSETS, HERO_SLIDES, Locale } from "@/data/homeData";

interface HeroProps {
  locale: Locale;
}

const MM_EASE = [0.22, 0.61, 0.36, 1] as const;

export default function Hero({ locale }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? HERO_SLIDES.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const slideNum = String(activeIndex + 1).padStart(2, "0");
  const totalSlides = String(HERO_SLIDES.length).padStart(2, "0");
  const buttonText = currentSlide.buttonLabel?.[locale] ?? "";
  const subtitleText = currentSlide.subtitle?.[locale] ?? "";

  return (
    <section
      id="home"
      className="px-3 sm:px-5 pt-[92px] sm:pt-[98px] pb-0 bg-pcbs-cream"
    >
      <div className="relative mx-auto max-w-[1440px] min-h-[76vh] sm:min-h-[82vh] lg:min-h-[86vh] rounded-2xl overflow-hidden bg-pcbs-dark flex flex-col justify-between">
        {/* Background Slide Image with Subtle Scale Entrance */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0.35, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.9, ease: MM_EASE }}
            className="absolute inset-0"
          >
            <img
              src={currentSlide.image}
              alt={currentSlide.title[locale]}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pcbs-dark/90 via-pcbs-dark/40 to-pcbs-dark/25" />
          </motion.div>
        </AnimatePresence>

        {/* Top Bar Inside Hero Frame: Slide Counter */}
        <div className="relative z-10 flex items-center justify-between px-6 sm:px-10 lg:px-14 pt-6 sm:pt-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: MM_EASE }}
            className="inline-flex items-center gap-2.5 rounded-full bg-pcbs-dark/65 backdrop-blur-md border border-white/15 px-4 py-1.5 text-xs font-medium text-white tracking-wider"
          >
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-pcbs-yellow" />
            <span>
              {slideNum} / {totalSlides}
            </span>
          </motion.div>

          {/* Desktop Slide Controls */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Slide"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-pcbs-yellow text-white hover:text-pcbs-ink border border-white/20 hover:border-pcbs-yellow backdrop-blur-md transition-all duration-300 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next Slide"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-pcbs-yellow text-white hover:text-pcbs-ink border border-white/20 hover:border-pcbs-yellow backdrop-blur-md transition-all duration-300 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </div>

        {/* Bottom Content Area */}
        <div className="relative z-10 px-6 sm:px-10 lg:px-14 pb-8 sm:pb-12 pt-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${locale}-${currentSlide.id}`}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -12 }}
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.08 },
                },
              }}
              className="max-w-3xl text-start"
            >
              <motion.h1
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.65, ease: MM_EASE },
                  },
                }}
                className="text-3xl sm:text-5xl lg:text-[60px] font-bold text-white leading-[1.12] tracking-tight"
              >
                {currentSlide.title[locale]}
              </motion.h1>

              {subtitleText && (
                <motion.p
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.65, ease: MM_EASE },
                    },
                  }}
                  className="mt-4 inline-block rounded-xl bg-pcbs-dark/75 backdrop-blur-md border border-white/10 px-4 py-2.5 text-sm sm:text-base text-pcbs-yellow-soft leading-relaxed"
                >
                  {subtitleText}
                </motion.p>
              )}

              {buttonText && currentSlide.buttonHref && (
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.6, ease: MM_EASE },
                    },
                  }}
                  className="mt-6"
                >
                  <motion.a
                    href={currentSlide.buttonHref}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="group inline-flex items-center gap-3 rounded-full bg-pcbs-yellow text-pcbs-ink px-6 py-3.5 text-sm sm:text-[15px] font-semibold hover:bg-pcbs-yellow-hover transition-colors duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.22)]"
                  >
                    <img
                      src={BRAND_ASSETS.calendarIcon}
                      alt=""
                      className="w-4 h-4 object-contain"
                    />
                    <span>{buttonText}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5 rtl:-scale-x-100" />
                  </motion.a>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Slide Progress Pills + Mobile Nav */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-400 cursor-pointer ${
                    idx === activeIndex
                      ? "w-8 bg-pcbs-yellow"
                      : "w-2.5 bg-white/35 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>

            <div className="flex sm:hidden items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Slide"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 text-white border border-white/20 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Slide"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 text-white border border-white/20 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
