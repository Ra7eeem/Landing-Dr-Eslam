"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ChevronDown, HelpCircle } from "lucide-react";
import { cn } from "@/shared/lib/utils";

const FAQ_KEYS = ["q1", "q2", "q3", "q4", "q5"] as const;

export function FaqSection() {
  const t = useTranslations("Faq");
  const [openKey, setOpenKey] = useState<string>("q1");

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1D4ED8]/20 bg-blue-50 px-4 py-1 text-xs sm:text-sm font-bold text-[#1D4ED8]">
            <HelpCircle className="size-4" />
            <span>{t("kicker")}</span>
          </span>
          <h2 className="mt-3 text-2xl sm:text-4xl font-black tracking-tight text-[#0A164E]">
            {t("title")}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            {t("subtitle")}
          </p>
        </motion.div>

        <div className="mt-10 space-y-3.5">
          {FAQ_KEYS.map((fk, idx) => {
            const isOpen = openKey === fk;
            return (
              <motion.div
                key={fk}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={cn(
                  "overflow-hidden rounded-3xl border transition-all duration-200",
                  isOpen
                    ? "border-[#1D4ED8]/45 bg-blue-50/25 shadow-sm"
                    : "border-slate-200/90 bg-slate-50/50 hover:bg-white"
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenKey(isOpen ? "" : fk)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-start cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-extrabold text-[#0A164E] leading-snug">
                    {t(`items.${fk}.q`)}
                  </span>
                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-full transition-all duration-200",
                      isOpen
                        ? "bg-[#1D4ED8] text-white rotate-180"
                        : "bg-white border border-slate-200 text-[#0A164E]"
                    )}
                  >
                    <ChevronDown className="size-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 text-xs sm:text-sm leading-relaxed text-slate-600">
                        {t(`items.${fk}.a`)}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
