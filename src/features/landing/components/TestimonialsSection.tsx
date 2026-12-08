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
      className="border-t border-slate-200/80 bg-[#FAFAFA] py-20 lg:py-32 dark:border-slate-800/80 dark:bg-[#090D16] overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, ease: CALM_EASE }}
          className="max-w-3xl"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0F766E] dark:text-[#2DD4BF]">
            {t("kicker")}
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
            {t("title")}
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {t("subtitle")}
          </p>
        </motion.div>

        {/* Mobile Swipeable Editorial Quote (< 1024px) */}
        <div className="mt-12 lg:hidden">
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
              className="cursor-grab active:cursor-grabbing rounded-2xl border border-slate-200/90 bg-white p-7 dark:border-slate-800 dark:bg-[#111827]"
            >
              <p className="text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                {t(`items.${activeKey}.verified`)}
              </p>

              <blockquote className="mt-4 text-base leading-[1.8] text-[#0F172A] dark:text-slate-100">
                &ldquo;{t(`items.${activeKey}.quote`)}&rdquo;
              </blockquote>

              <div className="mt-6 border-t border-slate-200/80 pt-4 dark:border-slate-800/80 flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#0F172A] dark:text-white">
                    {t(`items.${activeKey}.name`)}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {t(`items.${activeKey}.procedure`)}
                  </p>
                </div>
                <span className="text-xs text-slate-400 dark:text-slate-500">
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
              className="flex size-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-200 cursor-pointer"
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
                    "h-1.5 rounded-full transition-all duration-200 cursor-pointer",
                    idx === activeIndex
                      ? "w-7 bg-[#0F766E] dark:bg-[#2DD4BF]"
                      : "w-2 bg-slate-300 dark:bg-slate-700"
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextSlide}
              aria-label={t("nextAria")}
              className="flex size-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-200 cursor-pointer"
            >
              {isRTL ? (
                <ChevronLeft className="size-4" />
              ) : (
                <ChevronRight className="size-4" />
              )}
            </button>
          </div>
        </div>

        {/* Desktop 2x2 Architectural Hairline Quote Grid (>= 1024px) */}
        <div className="hidden lg:grid mt-14 grid-cols-2 border-t border-slate-200/80 dark:border-slate-800/80">
          {REVIEW_KEYS.map((rk, idx) => (
            <motion.div
              key={rk}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: CALM_EASE,
              }}
              className={cn(
                "flex flex-col justify-between border-b border-slate-200/80 py-10 dark:border-slate-800/80",
                idx % 2 === 0
                  ? "pe-12"
                  : "border-s border-slate-200/80 ps-12 dark:border-slate-800/80"
              )}
            >
              <div>
                <p className="text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                  {t(`items.${rk}.verified`)}
                </p>
                <blockquote className="mt-4 text-base leading-[1.85] text-[#0F172A] dark:text-slate-100">
                  &ldquo;{t(`items.${rk}.quote`)}&rdquo;
                </blockquote>
              </div>

              <div className="mt-8 flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#0F172A] dark:text-white">
                    {t(`items.${rk}.name`)}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {t(`items.${rk}.procedure`)}
                  </p>
                </div>
                <span className="text-xs text-slate-400 dark:text-slate-500">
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
