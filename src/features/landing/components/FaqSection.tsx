"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Minus, Plus } from "lucide-react";

const FAQ_KEYS = ["q1", "q2", "q3", "q4", "q5"] as const;
const CALM_EASE = [0.22, 1, 0.36, 1] as const;

export function FaqSection() {
  const t = useTranslations("Faq");
  const [openKey, setOpenKey] = useState<string>("q1");

  return (
    <section
      id="faq"
      className="border-t border-slate-200/80 bg-[#FAFAFA] py-20 lg:py-32 dark:border-slate-800/80 dark:bg-[#090D16]"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Intro Column (4 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: CALM_EASE }}
            className="lg:col-span-4"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0F766E] dark:text-[#2DD4BF]">
              {t("kicker")}
            </p>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
              {t("title")}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {t("subtitle")}
            </p>
          </motion.div>

          {/* Hairline-Divided Minimal Accordion (8 Cols) */}
          <div className="lg:col-span-8 divide-y divide-slate-200/80 border-y border-slate-200/80 dark:divide-slate-800/80 dark:border-slate-800/80">
            {FAQ_KEYS.map((fk) => {
              const isOpen = openKey === fk;
              return (
                <div key={fk}>
                  <button
                    type="button"
                    onClick={() => setOpenKey(isOpen ? "" : fk)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-5 sm:py-6 text-start cursor-pointer group"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#0F172A] transition-colors group-hover:text-[#0F766E] dark:text-slate-100 dark:group-hover:text-[#2DD4BF]">
                      {t(`items.${fk}.q`)}
                    </span>
                    <span className="shrink-0 text-slate-400 transition-colors group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF]">
                      {isOpen ? (
                        <Minus className="size-4" />
                      ) : (
                        <Plus className="size-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: CALM_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pe-8 text-xs sm:text-sm leading-[1.8] text-slate-600 dark:text-slate-300">
                          {t(`items.${fk}.a`)}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
