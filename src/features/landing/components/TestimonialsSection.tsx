"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  MessageSquareQuote,
  Star,
} from "lucide-react";
import { useLandingContext } from "../context/BookingAndTransitionContext";
import { cn } from "@/shared/lib/utils";

const REVIEW_KEYS = ["r1", "r2", "r3", "r4"] as const;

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
      className="py-16 sm:py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50/80 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1D4ED8]/20 bg-blue-50 px-4 py-1 text-xs sm:text-sm font-bold text-[#1D4ED8]">
            <MessageSquareQuote className="size-4" />
            <span>{t("kicker")}</span>
          </span>
          <h2 className="mt-3 text-2xl sm:text-4xl font-black tracking-tight text-[#0A164E]">
            {t("title")}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            {t("subtitle")}
          </p>
        </motion.div>

        {/* Mobile Touch-Swipeable Carousel (< 1024px) */}
        <div className="mt-10 lg:hidden">
          <div className="relative mx-auto max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeKey}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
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
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                className="cursor-grab active:cursor-grabbing rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-lg shadow-[#0A164E]/[0.06]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-[#F5B800]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-current" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                    <BadgeCheck className="size-3.5" />
                    {t(`items.${activeKey}.verified`)}
                  </span>
                </div>

                <blockquote className="mt-4 text-sm sm:text-base leading-relaxed font-medium text-slate-700">
                  &ldquo;{t(`items.${activeKey}.quote`)}&rdquo;
                </blockquote>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-extrabold text-[#0A164E]">
                      {t(`items.${activeKey}.name`)}
                    </p>
                    <p className="text-xs font-bold text-[#1D4ED8]">
                      {t(`items.${activeKey}.procedure`)}
                    </p>
                  </div>
                  <span className="rounded-xl bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    {t(`items.${activeKey}.location`)}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Mobile Carousel Controls */}
            <div className="mt-5 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={prevSlide}
                aria-label={t("prevAria")}
                className="flex size-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0A164E] shadow-2xs active:scale-95 cursor-pointer"
              >
                {isRTL ? (
                  <ChevronRight className="size-5" />
                ) : (
                  <ChevronLeft className="size-5" />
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
                      "h-2.5 rounded-full transition-all duration-300 cursor-pointer",
                      idx === activeIndex
                        ? "w-8 bg-[#1D4ED8]"
                        : "w-2.5 bg-slate-300 hover:bg-slate-400"
                    )}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextSlide}
                aria-label={t("nextAria")}
                className="flex size-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0A164E] shadow-2xs active:scale-95 cursor-pointer"
              >
                {isRTL ? (
                  <ChevronLeft className="size-5" />
                ) : (
                  <ChevronRight className="size-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Desktop 4-Card Luxury Grid (>= 1024px) */}
        <div className="hidden lg:grid mt-12 grid-cols-2 gap-6">
          {REVIEW_KEYS.map((rk, idx) => (
            <motion.div
              key={rk}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1D4ED8]/40 hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-[#F5B800]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-current" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-xs font-bold text-emerald-700">
                    <BadgeCheck className="size-3.5" />
                    {t(`items.${rk}.verified`)}
                  </span>
                </div>

                <blockquote className="mt-4 text-base leading-relaxed font-medium text-slate-700">
                  &ldquo;{t(`items.${rk}.quote`)}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-extrabold text-[#0A164E]">
                    {t(`items.${rk}.name`)}
                  </p>
                  <p className="mt-0.5 text-xs font-bold text-[#1D4ED8]">
                    {t(`items.${rk}.procedure`)}
                  </p>
                </div>
                <span className="rounded-xl bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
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
