"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  History,
  Mic2,
  Send,
  Sparkles,
} from "lucide-react";
import {
  FacebookBrandIcon,
  YouTubeBrandIcon,
} from "@/shared/components/BrandIcons";
import { cn } from "@/shared/lib/utils";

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
      <section id="timeline" className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1D4ED8]/20 bg-blue-50 px-4 py-1 text-xs sm:text-sm font-bold text-[#1D4ED8]">
              <History className="size-4" />
              <span>{t("kicker")}</span>
            </span>
            <h2 className="mt-3 text-2xl sm:text-4xl font-black tracking-tight text-[#0A164E]">
              {t("title")}
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            {/* Vertical Career Timeline (7 Cols) */}
            <div className="lg:col-span-7">
              <div className="relative border-s-2 border-[#1D4ED8]/30 ps-6 sm:ps-8 space-y-6">
                {timelineItems.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.38, delay: idx * 0.05 }}
                    className="relative"
                  >
                    <span
                      className={cn(
                        "absolute -start-[33px] sm:-start-[41px] top-5 flex size-4 items-center justify-center rounded-full ring-4 ring-white",
                        item.isCurrent
                          ? "bg-[#1D4ED8] shadow-md shadow-[#1D4ED8]/40"
                          : "bg-[#F5B800]"
                      )}
                    />

                    <div
                      className={cn(
                        "rounded-3xl border p-5 sm:p-6 transition-all duration-300 hover:shadow-md",
                        item.isCurrent
                          ? "border-blue-200/80 bg-gradient-to-br from-blue-50/40 via-white to-slate-50/60"
                          : "border-slate-200/80 bg-slate-50/50 hover:bg-white"
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A164E] px-3 py-1 text-xs font-extrabold text-[#F5B800]">
                          {t(`items.${item.id}.period`)}
                        </span>
                        <span className="rounded-full border border-slate-200 bg-white px-3 py-0.5 text-xs font-bold text-[#1D4ED8]">
                          {t(`items.${item.id}.badge`)}
                        </span>
                      </div>
                      <h3 className="mt-3 text-base sm:text-lg font-extrabold text-[#0A164E]">
                        {t(`items.${item.id}.role`)}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm font-bold text-[#1D4ED8]">
                        {t(`items.${item.id}.institution`)}
                      </p>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
                        {t(`items.${item.id}.details`)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Highlights + Teaching + Selected Courses (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="rounded-3xl border border-slate-200/80 bg-slate-50/70 p-6 sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[#0A164E] text-[#F5B800]">
                    <Sparkles className="size-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0A164E]">
                    {t("highlightsTitle")}
                  </h3>
                </div>
                <ul className="mt-4 space-y-3">
                  {highlightKeys.map((hk) => (
                    <li
                      key={hk}
                      className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 text-[#1D4ED8] shrink-0" />
                      <span>{t(`highlights.${hk}`)}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-blue-500/12 text-[#1D4ED8]">
                    <Mic2 className="size-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0A164E]">
                    {t("teachingTitle")}
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {teachingKeys.map((tk) => (
                    <li
                      key={tk}
                      className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-slate-600"
                    >
                      <span className="mt-1.5 size-1.5 rounded-full bg-[#F5B800] shrink-0" />
                      <span>{t(`teaching.${tk}`)}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="rounded-3xl border border-amber-200/70 bg-gradient-to-br from-amber-50/60 via-white to-slate-50 p-6 sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[#F5B800]/20 text-[#9A6F04]">
                    <GraduationCap className="size-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0A164E]">
                    {t("coursesTitle")}
                  </h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {courseKeys.map((ck) => (
                    <span
                      key={ck}
                      className="rounded-xl border border-amber-200/80 bg-white px-3 py-1.5 text-xs font-bold text-[#0A164E] shadow-2xs"
                    >
                      {t(`courses.${ck}`)}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Medical Education & Professional Outreach Hub */}
      <section
        id="education-hub"
        className="relative overflow-hidden bg-gradient-to-br from-[#0B1A4F] via-[#0A164E] to-[#061038] py-16 sm:py-24 text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -top-24 end-1/4 h-80 w-80 rounded-full bg-[#1D4ED8]/25 blur-[120px]" />
          <div className="absolute bottom-0 start-1/4 h-80 w-80 rounded-full bg-[#F5B800]/15 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5B800]/40 bg-[#F5B800]/12 px-4 py-1 text-xs sm:text-sm font-bold text-[#FDE08D]">
              <BookOpen className="size-4 text-[#F5B800]" />
              <span>{tEdu("kicker")}</span>
            </span>
            <h2 className="mt-3 text-2xl sm:text-4xl font-black tracking-tight text-white">
              {tEdu("title")}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300">
              {tEdu("subtitle")}
            </p>
          </motion.div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.38, delay: idx * 0.06 }}
                  className="group flex flex-col justify-between rounded-3xl border border-white/14 bg-white/[0.06] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#F5B800]/55 hover:bg-white/[0.1]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={cn(
                          "flex size-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg",
                          ch.platform === "telegram" && "bg-[#0284C7]",
                          ch.platform === "youtube" && "bg-[#DC2626]",
                          ch.platform === "facebook" && "bg-[#2563EB]"
                        )}
                      >
                        <PlatformIcon className="size-5" />
                      </div>
                      <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-extrabold text-[#FDE08D]">
                        {tEdu(`channels.${ch.key}.badge`)}
                      </span>
                    </div>

                    <h3 className="mt-4 text-base sm:text-lg font-extrabold text-white transition-colors group-hover:text-[#F5B800]">
                      {tEdu(`channels.${ch.key}.title`)}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#7DD3FC]">
                      {tEdu(`channels.${ch.key}.subtitle`)}
                    </p>
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-300">
                      {tEdu(`channels.${ch.key}.description`)}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-2 text-xs font-bold text-[#F5B800]">
                    <span dir="ltr" className="truncate font-mono text-[11px]">
                      {ch.handle}
                    </span>
                    <ExternalLink className="size-4 shrink-0 transition-transform group-hover:scale-110" />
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
