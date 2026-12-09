"use client";

import { motion } from "framer-motion";
import { Locale, PARTNERS_CONTENT, PartnerLogo } from "@/data/homeData";

interface PartnersProps {
  locale: Locale;
}

const MM_EASE = [0.22, 0.61, 0.36, 1] as const;

function LogoCard({ item, index }: { item: PartnerLogo; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: MM_EASE }}
      whileHover={{ y: -2 }}
      className="h-28 sm:h-32 rounded-[10px] bg-pcbs-sand border border-transparent hover:bg-pcbs-sand-deep hover:border-pcbs-ink/15 transition-all duration-400 flex items-center justify-center px-6 py-4"
    >
      <img
        src={item.image}
        alt={item.name}
        className="max-h-14 sm:max-h-16 w-auto object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
      />
    </motion.div>
  );
}

export default function Partners({ locale }: PartnersProps) {
  return (
    <section className="px-3 sm:px-5 pt-8 sm:pt-12 pb-8 bg-pcbs-cream">
      <div className="mx-auto max-w-[1440px] rounded-2xl bg-white border border-pcbs-ink/8 px-6 sm:px-12 lg:px-16 py-14 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: MM_EASE }}
          className="pb-10 border-b border-pcbs-ink/10 flex items-center justify-between"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-bold text-pcbs-ink tracking-tight text-start">
            {PARTNERS_CONTENT.heading[locale]}
          </h2>
          <span className="hidden sm:inline-block w-12 h-1 rounded-full bg-pcbs-yellow" />
        </motion.div>

        {/* Clean 6-Column Partner Grid (Zero Duplicates) */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {PARTNERS_CONTENT.items.map((partner, idx) => (
            <LogoCard key={partner.image} item={partner} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
