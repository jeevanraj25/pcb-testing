"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Locale } from "@/data/homeData";
import Navbar from "@/components/home/Navbar";
import Hero from "@/components/home/Hero";
import AboutLinks from "@/components/home/AboutLinks";
import Divisions from "@/components/home/Divisions";
import PartnerStatement from "@/components/home/PartnerStatement";
import Partners from "@/components/home/Partners";
import CareerBanner from "@/components/home/CareerBanner";
import Testimonials from "@/components/home/Testimonials";
import Contact from "@/components/home/Contact";
import Footer from "@/components/home/Footer";

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const handleToggleLocale = () => {
    setLocale((prev) => (prev === "en" ? "ar" : "en"));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir={locale === "ar" ? "rtl" : "ltr"}
        className="min-h-screen flex flex-col bg-pcbs-cream text-pcbs-ink"
      >
        <Navbar locale={locale} onToggleLocale={handleToggleLocale} />

        <main className="flex-1">
          <Hero locale={locale} />
          <AboutLinks locale={locale} />
          <Divisions locale={locale} />
          <PartnerStatement locale={locale} />
          <Partners locale={locale} />
          <CareerBanner locale={locale} />
          <Testimonials locale={locale} />
          <Contact locale={locale} />
        </main>

        <Footer locale={locale} />
      </div>
    </MotionConfig>
  );
}
