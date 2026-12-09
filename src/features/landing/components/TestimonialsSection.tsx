"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLandingContext } from "../context/BookingAndTransitionContext";
import { cn } from "@/shared/lib/utils";

const REVIEW_KEYS = ["r1", "r2", "r3", "r4"] as const;
const CALM_EASE = [0.22, 1, 0.36, 1] as const;

export function TestimonialsSection() {
  const t = useTranslations("Reviews");
  const { isRTL } = useLandingContext();
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () =>
    setActiveIndex((prev) => (prev + 1) % REVIEW_KEYS.length);
  const prevSlide = () =>
    setActiveIndex(
      (prev) => (prev - 1 + REVIEW_KEYS.length) % REVIEW_KEYS.length
    );

  const activeKey = REVIEW_KEYS[activeIndex];

  return (
    <section
      id="reviews"
      className="border-t border-[#081554]/14 bg-[#F5F4EE] py-20 lg:py-28 dark:border-[#F5F4EE]/14 dark:bg-[#050B2E] overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: CALM_EASE }}
          className="max-w-3xl"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0B3BDB] dark:text-[#D8BD4E]">
            {t("kicker")}
          </p>
          <h2 className="font-display mt-2.5 text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#081554] dark:text-[#F5F4EE]">
            {t("title")}
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#565D7D] dark:text-[#A7ABB5]">
            {t("subtitle")}
          </p>
        </motion.div>

        {/* Mobile Swipeable Carousel (< 1024px) */}
        <div className="mt-10 lg:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeKey}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.16}
              onDragEnd={(_, info) => {
                const threshold = 45;
                if (info.offset.x < -threshold) {
                  if (isRTL) {
                    prevSlide();
                  } else {
                    nextSlide();
                  }
                } else if (info.offset.x > threshold) {
                  if (isRTL) {
                    nextSlide();
                  } else {
                    prevSlide();
                  }
                }
              }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: CALM_EASE }}
              className="cursor-grab active:cursor-grabbing rounded-3xl border border-[#081554]/15 bg-[#E3E6F1] p-7 dark:border-[#F5F4EE]/15 dark:bg-[#0B1346]"
            >
              <p className="text-xs font-semibold text-[#0B3BDB] dark:text-[#D8BD4E]">
                {t(`items.${activeKey}.verified`)}
              </p>

              <blockquote className="mt-4 text-base leading-[1.85] text-[#081554] dark:text-[#F5F4EE]">
                &ldquo;{t(`items.${activeKey}.quote`)}&rdquo;
              </blockquote>

              <div className="mt-6 border-t border-[#081554]/15 pt-4 dark:border-[#F5F4EE]/15 flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#081554] dark:text-[#F5F4EE]">
                    {t(`items.${activeKey}.name`)}
                  </p>
                  <p className="mt-0.5 text-xs text-[#565D7D] dark:text-[#A7ABB5]">
                    {t(`items.${activeKey}.procedure`)}
                  </p>
                </div>
                <span className="text-xs text-[#565D7D] dark:text-[#A7ABB5]">
                  {t(`items.${activeKey}.location`)}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-5 flex items-center justify-between">
            <button
              type="button"
              onClick={prevSlide}
              aria-label={t("prevAria")}
              className="flex size-9 items-center justify-center rounded-full border border-[#081554]/20 bg-white text-[#081554] dark:border-[#F5F4EE]/20 dark:bg-[#0B1346] dark:text-[#F5F4EE] cursor-pointer"
            >
              {isRTL ? (
                <ChevronRight className="size-4" />
              ) : (
                <ChevronLeft className="size-4" />
              )}
            </button>

            <div className="flex items-center gap-2">
              {REVIEW_KEYS.map((rk, idx) => (
                <button
                  key={rk}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={cn(
                    "h-2 rounded-full transition-all duration-200 cursor-pointer",
                    idx === activeIndex
                      ? "w-7 bg-[#081554] dark:bg-[#D8BD4E]"
                      : "w-2 bg-[#081554]/25 dark:bg-[#F5F4EE]/25"
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextSlide}
              aria-label={t("nextAria")}
              className="flex size-9 items-center justify-center rounded-full border border-[#081554]/20 bg-white text-[#081554] dark:border-[#F5F4EE]/20 dark:bg-[#0B1346] dark:text-[#F5F4EE] cursor-pointer"
            >
              {isRTL ? (
                <ChevronLeft className="size-4" />
              ) : (
                <ChevronRight className="size-4" />
              )}
            </button>
          </div>
        </div>

        {/* Desktop 2x2 Editorial Grid (>= 1024px) */}
        <div className="hidden lg:grid mt-14 grid-cols-2 border-t border-[#081554]/15 dark:border-[#F5F4EE]/15">
          {REVIEW_KEYS.map((rk, idx) => (
            <motion.div
              key={rk}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: CALM_EASE,
              }}
              className={cn(
                "flex flex-col justify-between border-b border-[#081554]/15 py-10 dark:border-[#F5F4EE]/15",
                idx % 2 === 0
                  ? "pe-12"
                  : "border-s border-[#081554]/15 ps-12 dark:border-[#F5F4EE]/15"
              )}
            >
              <div>
                <p className="text-xs font-semibold text-[#0B3BDB] dark:text-[#D8BD4E]">
                  {t(`items.${rk}.verified`)}
                </p>
                <blockquote className="mt-4 text-base leading-[1.85] text-[#081554] dark:text-[#F5F4EE]">
                  &ldquo;{t(`items.${rk}.quote`)}&rdquo;
                </blockquote>
              </div>

              <div className="mt-8 flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#081554] dark:text-[#F5F4EE]">
                    {t(`items.${rk}.name`)}
                  </p>
                  <p className="mt-0.5 text-xs text-[#565D7D] dark:text-[#A7ABB5]">
                    {t(`items.${rk}.procedure`)}
                  </p>
                </div>
                <span className="text-xs text-[#565D7D] dark:text-[#A7ABB5]">
                  {t(`items.${rk}.location`)}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
