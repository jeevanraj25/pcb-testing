"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Download, Menu, X, Globe, ArrowUpRight } from "lucide-react";
import { BRAND_ASSETS, Locale, NAV_DATA } from "@/data/homeData";

interface NavbarProps {
  locale: Locale;
  onToggleLocale: () => void;
}

const MM_EASE = [0.22, 0.61, 0.36, 1] as const;

export default function Navbar({ locale, onToggleLocale }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setAboutOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pointer-events-none">
      <div
        className={`pointer-events-auto transition-all duration-400 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
          scrolled
            ? "mx-0 mt-0 rounded-none bg-white/95 backdrop-blur-xl border-b border-pcbs-ink/10 shadow-[0_2px_16px_rgba(24,24,24,0.08)]"
            : "mx-3 sm:mx-5 mt-3 rounded-2xl bg-white/92 backdrop-blur-md border border-pcbs-ink/10 shadow-[0_12px_34px_rgba(24,24,24,0.12)]"
        }`}
      >
        <div
          className={`mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 flex items-center justify-between transition-all duration-400 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
            scrolled ? "h-16" : "h-[74px]"
          }`}
        >
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pcbs-yellow rounded-md"
          >
            <img
              src={BRAND_ASSETS.headerLogo}
              alt="PCBS Logo"
              className={`w-auto object-contain transition-all duration-400 ${
                scrolled ? "h-8 sm:h-9" : "h-9 sm:h-10"
              }`}
            />
          </a>

          {/* Desktop Center Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 xl:gap-7 text-[13.5px] font-medium text-pcbs-ink"
          >
            <a
              href={NAV_DATA.home.href[locale]}
              className="mm-underline py-1 text-pcbs-ink hover:text-pcbs-muted transition-colors whitespace-nowrap"
            >
              {NAV_DATA.home.label[locale]}
            </a>

            {/* About Us Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setAboutOpen(true)}
              onMouseLeave={() => setAboutOpen(false)}
            >
              <button
                type="button"
                aria-expanded={aboutOpen}
                onClick={() => setAboutOpen((prev) => !prev)}
                className="mm-underline inline-flex items-center gap-1 py-1 text-pcbs-ink hover:text-pcbs-muted transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{NAV_DATA.aboutLabel[locale]}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    aboutOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {aboutOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.24, ease: MM_EASE }}
                    className="absolute start-0 top-full pt-3 w-60 z-50"
                  >
                    <div className="rounded-xl bg-white border border-pcbs-ink/10 shadow-[0_20px_50px_rgba(24,24,24,0.14)] p-2">
                      {NAV_DATA.aboutDropdown.map((item) => (
                        <a
                          key={item.href[locale]}
                          href={item.href[locale]}
                          className="group flex items-center justify-between rounded-lg px-3.5 py-2 text-[13px] font-medium text-pcbs-ink hover:bg-pcbs-sand transition-colors"
                        >
                          <span className="text-start">{item.label[locale]}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-pcbs-muted opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 rtl:-scale-x-100" />
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {NAV_DATA.links.map((link) => (
              <a
                key={link.href[locale]}
                href={link.href[locale]}
                className="mm-underline py-1 text-pcbs-ink hover:text-pcbs-muted transition-colors whitespace-nowrap"
              >
                {link.label[locale]}
              </a>
            ))}
          </nav>

          {/* Desktop Right Controls */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleLocale}
              aria-label={locale === "en" ? "Switch to Arabic" : "Switch to English"}
              className="inline-flex items-center justify-center gap-1.5 h-10 px-3.5 rounded-full border border-pcbs-ink/15 text-[13px] font-semibold text-pcbs-ink hover:border-pcbs-ink hover:bg-pcbs-sand transition-all duration-300 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-pcbs-muted" />
              <span>{NAV_DATA.langToggleLabel[locale]}</span>
            </button>

            <motion.a
              href={NAV_DATA.profileCta.href[locale]}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-2 h-10 px-5 rounded-full bg-pcbs-yellow text-pcbs-ink text-[13px] font-semibold tracking-tight hover:bg-pcbs-ink hover:text-white transition-colors duration-300 shadow-xs"
            >
              <span>{NAV_DATA.profileCta.label[locale]}</span>
              <Download className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </motion.a>
          </div>

          {/* Mobile Utility Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onToggleLocale}
              className="inline-flex items-center justify-center h-9 px-3 rounded-full border border-pcbs-ink/15 text-xs font-semibold text-pcbs-ink hover:bg-pcbs-sand transition-colors cursor-pointer"
            >
              {NAV_DATA.langToggleLabel[locale]}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-pcbs-yellow text-pcbs-ink hover:bg-pcbs-yellow-hover transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.32, ease: MM_EASE }}
              className="lg:hidden overflow-hidden border-t border-pcbs-ink/10"
            >
              <div className="px-4 py-4 space-y-1 max-h-[75vh] overflow-y-auto">
                <a
                  href={NAV_DATA.home.href[locale]}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-pcbs-ink hover:bg-pcbs-sand"
                >
                  {NAV_DATA.home.label[locale]}
                </a>

                <div>
                  <button
                    type="button"
                    onClick={() => setMobileAboutOpen((prev) => !prev)}
                    className="w-full flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold text-pcbs-ink hover:bg-pcbs-sand cursor-pointer"
                  >
                    <span>{NAV_DATA.aboutLabel[locale]}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileAboutOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileAboutOpen && (
                    <div className="ps-4 py-1 space-y-1 border-s border-pcbs-ink/15 ms-3">
                      {NAV_DATA.aboutDropdown.map((item) => (
                        <a
                          key={item.href[locale]}
                          href={item.href[locale]}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-lg px-3 py-2 text-[13px] font-medium text-pcbs-muted hover:text-pcbs-ink hover:bg-pcbs-sand"
                        >
                          {item.label[locale]}
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {NAV_DATA.links.map((link) => (
                  <a
                    key={link.href[locale]}
                    href={link.href[locale]}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-pcbs-ink hover:bg-pcbs-sand"
                  >
                    {link.label[locale]}
                  </a>
                ))}

                <div className="pt-3">
                  <a
                    href={NAV_DATA.profileCta.href[locale]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full h-11 rounded-full bg-pcbs-yellow text-pcbs-ink text-sm font-semibold"
                  >
                    <span>{NAV_DATA.profileCta.label[locale]}</span>
                    <Download className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
