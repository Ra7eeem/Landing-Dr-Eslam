"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Send } from "lucide-react";
import {
  FacebookBrandIcon,
  YouTubeBrandIcon,
} from "@/shared/components/BrandIcons";
import { cn } from "@/shared/lib/utils";

const CALM_EASE = [0.22, 1, 0.36, 1] as const;

export function TimelineAndAcademicSection() {
  const t = useTranslations("Timeline");
  const tEdu = useTranslations("EducationHub");

  const timelineItems = [
    { id: "t1", isCurrent: true },
    { id: "t2", isCurrent: true },
    { id: "t3", isCurrent: true },
    { id: "t4", isCurrent: true },
    { id: "t5", isCurrent: false },
    { id: "t6", isCurrent: false },
    { id: "t7", isCurrent: false },
  ] as const;

  const highlightKeys = ["h1", "h2", "h3", "h4", "h5", "h6", "h7"] as const;
  const teachingKeys = ["a1", "a2", "a3", "a4", "a5"] as const;
  const courseKeys = [
    "c1",
    "c2",
    "c3",
    "c4",
    "c5",
    "c6",
    "c7",
    "c8",
    "c9",
  ] as const;

  const digitalChannels = [
    {
      key: "ch1" as const,
      platform: "telegram" as const,
      url: "https://t.me/+VBWzAxcfs0JIMjE0",
      handle: "t.me/+VBWzAxcfs0JIMjE0",
    },
    {
      key: "ch2" as const,
      platform: "telegram" as const,
      url: "https://t.me/+V5AvlmN7mnE5YmZk",
      handle: "t.me/+V5AvlmN7mnE5YmZk",
    },
    {
      key: "ch3" as const,
      platform: "youtube" as const,
      url: "https://youtube.com/@eslamabdallah163",
      handle: "youtube.com/@eslamabdallah163",
    },
    {
      key: "ch4" as const,
      platform: "facebook" as const,
      url: "https://facebook.com/share/1MZBRxNTiq",
      handle: "facebook.com/share/1MZBRxNTiq",
    },
  ];

  return (
    <>
      {/* Career Timeline & Clinical Experience */}
      <section
        id="timeline"
        className="border-t border-slate-200/80 bg-[#FAFAFA] py-20 lg:py-32 dark:border-slate-800/80 dark:bg-[#090D16]"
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
          </motion.div>

          <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Vertical Career Ledger (7 Cols) */}
            <div className="lg:col-span-7">
              <div className="relative border-s border-slate-200 ps-6 sm:ps-8 space-y-10 dark:border-slate-800">
                {timelineItems.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.03,
                      ease: CALM_EASE,
                    }}
                    className="relative"
                  >
                    <span
                      className={cn(
                        "absolute -start-[29px] sm:-start-[37px] top-1.5 size-2.5 rounded-full ring-4 ring-[#FAFAFA] dark:ring-[#090D16]",
                        item.isCurrent
                          ? "bg-[#0F766E] dark:bg-[#2DD4BF]"
                          : "bg-slate-300 dark:bg-slate-600"
                      )}
                    />

                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                        {t(`items.${item.id}.period`)}
                      </span>
                      <span className="text-xs text-slate-400 dark:text-slate-500">
                        {t(`items.${item.id}.badge`)}
                      </span>
                    </div>

                    <h3 className="mt-1 text-base sm:text-lg font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {t(`items.${item.id}.role`)}
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
                      {t(`items.${item.id}.institution`)}
                    </p>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                      {t(`items.${item.id}.details`)}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Concise Editorial Practice & Academic Notes (5 Cols) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: 0.08, ease: CALM_EASE }}
              className="lg:col-span-5 space-y-10"
            >
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {t("highlightsTitle")}
                </h3>
                <ul className="mt-4 space-y-2.5 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                  {highlightKeys.map((hk) => (
                    <li
                      key={hk}
                      className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      <span className="mt-2 size-1 rounded-full bg-[#0F766E] dark:bg-[#2DD4BF] shrink-0" />
                      <span>{t(`highlights.${hk}`)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {t("teachingTitle")}
                </h3>
                <ul className="mt-4 space-y-2.5 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                  {teachingKeys.map((tk) => (
                    <li
                      key={tk}
                      className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      <span className="mt-2 size-1 rounded-full bg-slate-400 dark:bg-slate-500 shrink-0" />
                      <span>{t(`teaching.${tk}`)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {t("coursesTitle")}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                  {courseKeys.map((ck) => (
                    <span
                      key={ck}
                      className="rounded-lg border border-slate-200/90 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300"
                    >
                      {t(`courses.${ck}`)}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Digital Medical Education & Outreach Directory */}
      <section
        id="education-hub"
        className="border-t border-slate-200/80 bg-white py-20 lg:py-32 dark:border-slate-800/80 dark:bg-[#0C121E]"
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
              {tEdu("kicker")}
            </p>
            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
              {tEdu("title")}
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {tEdu("subtitle")}
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {digitalChannels.map((ch, idx) => {
              const PlatformIcon =
                ch.platform === "telegram"
                  ? Send
                  : ch.platform === "youtube"
                  ? YouTubeBrandIcon
                  : FacebookBrandIcon;

              return (
                <motion.a
                  key={ch.key}
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: CALM_EASE,
                  }}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#FAFAFA] p-6 transition-colors duration-200 hover:border-[#0F766E]/60 hover:bg-white dark:border-slate-800 dark:bg-[#111827] dark:hover:border-[#2DD4BF]/50"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex size-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-[#090D16] dark:text-slate-200">
                        <PlatformIcon className="size-4" />
                      </span>
                      <span className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                        {tEdu(`channels.${ch.key}.badge`)}
                      </span>
                    </div>

                    <h3 className="mt-5 text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {tEdu(`channels.${ch.key}.title`)}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {tEdu(`channels.${ch.key}.subtitle`)}
                    </p>
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {tEdu(`channels.${ch.key}.description`)}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-2 border-t border-slate-200/80 pt-3.5 text-xs font-medium text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
                    <span dir="ltr" className="truncate font-mono text-[11px]">
                      {ch.handle}
                    </span>
                    <ArrowUpRight className="size-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#0F766E] dark:text-[#2DD4BF]" />
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
