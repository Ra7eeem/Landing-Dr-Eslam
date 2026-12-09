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
        className="border-t border-[#081554]/14 bg-[#F5F4EE] py-20 lg:py-28 dark:border-[#F5F4EE]/14 dark:bg-[#050B2E]"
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
          </motion.div>

          <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Vertical Career Timeline (order-1 on mobile & desktop) */}
            <div className="lg:col-span-7">
              <div className="relative border-s border-[#081554]/20 ps-6 sm:ps-8 space-y-10 dark:border-[#F5F4EE]/20">
                {timelineItems.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.03,
                      ease: CALM_EASE,
                    }}
                    className="relative"
                  >
                    <span
                      className={cn(
                        "absolute -start-[29px] sm:-start-[37px] top-1.5 size-2.5 rounded-full ring-4 ring-[#F5F4EE] dark:ring-[#050B2E]",
                        item.isCurrent
                          ? "bg-[#D8BD4E]"
                          : "bg-[#565D7D]/50 dark:bg-[#A7ABB5]/50"
                      )}
                    />

                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold text-[#0B3BDB] dark:text-[#D8BD4E]">
                        {t(`items.${item.id}.period`)}
                      </span>
                      <span className="text-xs text-[#565D7D] dark:text-[#A7ABB5]">
                        {t(`items.${item.id}.badge`)}
                      </span>
                    </div>

                    <h3 className="mt-1 text-base sm:text-lg font-semibold text-[#081554] dark:text-[#F5F4EE]">
                      {t(`items.${item.id}.role`)}
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#565D7D] dark:text-[#A7ABB5]">
                      {t(`items.${item.id}.institution`)}
                    </p>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#565D7D] dark:text-[#A7ABB5]">
                      {t(`items.${item.id}.details`)}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Practice Highlights, Teaching & Courses (order-2) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: 0.08, ease: CALM_EASE }}
              className="lg:col-span-5 space-y-10"
            >
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#081554] dark:text-[#F5F4EE]">
                  {t("highlightsTitle")}
                </h3>
                <ul className="mt-4 space-y-2.5 border-t border-[#081554]/15 pt-4 dark:border-[#F5F4EE]/15">
                  {highlightKeys.map((hk) => (
                    <li
                      key={hk}
                      className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#565D7D] dark:text-[#A7ABB5]"
                    >
                      <span className="mt-2 size-1.5 rounded-full bg-[#D8BD4E] shrink-0" />
                      <span>{t(`highlights.${hk}`)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#081554] dark:text-[#F5F4EE]">
                  {t("teachingTitle")}
                </h3>
                <ul className="mt-4 space-y-2.5 border-t border-[#081554]/15 pt-4 dark:border-[#F5F4EE]/15">
                  {teachingKeys.map((tk) => (
                    <li
                      key={tk}
                      className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#565D7D] dark:text-[#A7ABB5]"
                    >
                      <span className="mt-2 size-1.5 rounded-full bg-[#0B3BDB] dark:bg-[#D8BD4E] shrink-0" />
                      <span>{t(`teaching.${tk}`)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#081554] dark:text-[#F5F4EE]">
                  {t("coursesTitle")}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2 border-t border-[#081554]/15 pt-4 dark:border-[#F5F4EE]/15">
                  {courseKeys.map((ck) => (
                    <span
                      key={ck}
                      className="rounded-xl border border-[#081554]/15 bg-[#E3E6F1] px-3 py-1.5 text-xs font-medium text-[#081554] dark:border-[#F5F4EE]/15 dark:bg-[#0B1346] dark:text-[#F5F4EE]"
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
        className="border-t border-[#081554]/14 bg-[#E3E6F1]/55 py-20 lg:py-28 dark:border-[#F5F4EE]/14 dark:bg-[#0B1346]/65"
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
              {tEdu("kicker")}
            </p>
            <h2 className="font-display mt-2.5 text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#081554] dark:text-[#F5F4EE]">
              {tEdu("title")}
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#565D7D] dark:text-[#A7ABB5]">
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
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: CALM_EASE,
                  }}
                  className="group flex flex-col justify-between rounded-3xl border border-[#081554]/15 bg-[#F5F4EE] p-6 transition-transform duration-200 hover:-translate-y-1 dark:border-[#F5F4EE]/15 dark:bg-[#050B2E]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex size-10 items-center justify-center rounded-xl border border-[#081554]/15 bg-white text-[#081554] dark:border-[#F5F4EE]/15 dark:bg-[#0B1346] dark:text-[#F5F4EE]">
                        <PlatformIcon className="size-4" />
                      </span>
                      <span className="text-xs font-semibold text-[#0B3BDB] dark:text-[#D8BD4E]">
                        {tEdu(`channels.${ch.key}.badge`)}
                      </span>
                    </div>

                    <h3 className="mt-5 text-base font-semibold text-[#081554] dark:text-[#F5F4EE]">
                      {tEdu(`channels.${ch.key}.title`)}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#565D7D] dark:text-[#A7ABB5]">
                      {tEdu(`channels.${ch.key}.subtitle`)}
                    </p>
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#565D7D] dark:text-[#A7ABB5]">
                      {tEdu(`channels.${ch.key}.description`)}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#081554]/14 pt-3.5 text-xs font-medium text-[#565D7D] dark:border-[#F5F4EE]/14 dark:text-[#A7ABB5]">
                    <span dir="ltr" className="truncate font-mono text-[11px]">
                      {ch.handle}
                    </span>
                    <ArrowUpRight className="size-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#0B3BDB] dark:text-[#D8BD4E]" />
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
