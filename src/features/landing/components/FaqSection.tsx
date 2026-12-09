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
      className="border-t border-[#081554]/14 bg-[#F5F4EE] py-20 lg:py-28 dark:border-[#F5F4EE]/14 dark:bg-[#050B2E]"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: CALM_EASE }}
            className="lg:col-span-4"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0B3BDB] dark:text-[#D8BD4E]">
              {t("kicker")}
            </p>
            <h2 className="font-display mt-2.5 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#081554] dark:text-[#F5F4EE]">
              {t("title")}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#565D7D] dark:text-[#A7ABB5]">
              {t("subtitle")}
            </p>
          </motion.div>

          <div className="lg:col-span-8 divide-y divide-[#081554]/15 border-y border-[#081554]/15 dark:divide-[#F5F4EE]/15 dark:border-[#F5F4EE]/15">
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
                    <span className="text-sm sm:text-base font-semibold text-[#081554] transition-colors group-hover:text-[#0B3BDB] dark:text-[#F5F4EE] dark:group-hover:text-[#D8BD4E]">
                      {t(`items.${fk}.q`)}
                    </span>
                    <span className="shrink-0 text-[#565D7D] transition-colors group-hover:text-[#0B3BDB] dark:text-[#A7ABB5] dark:group-hover:text-[#D8BD4E]">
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
                        <p className="pb-6 pe-8 text-xs sm:text-sm leading-[1.85] text-[#565D7D] dark:text-[#A7ABB5]">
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
