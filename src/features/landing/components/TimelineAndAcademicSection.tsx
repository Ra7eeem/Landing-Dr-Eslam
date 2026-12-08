"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Facebook,
  GraduationCap,
  History,
  Mic2,
  Send,
  Sparkles,
  Youtube,
} from "lucide-react";
import {
  ACADEMIC_COURSES,
  CAREER_TIMELINE,
  DIGITAL_CHANNELS,
  EXPERIENCE_HIGHLIGHTS,
  TEACHING_ACTIVITIES,
} from "@/data/dr-eslam-data";
import { useLanguage } from "../context/LanguageContext";
import { cn } from "@/shared/lib/utils";

export function TimelineAndAcademicSection() {
  const { lang, t } = useLanguage();

  return (
    <>
      {/* Career Timeline & Experience Highlights Section */}
      <section id="timeline" className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0D9488]/25 bg-teal-50 px-4 py-1 text-xs sm:text-sm font-bold text-[#0F766E]">
              <History className="size-4" />
              <span>
                {lang === "ar"
                  ? "التدرج الوظيفي والخبرة الإكلينيكية (2011 – حتى الآن)"
                  : "Clinical & Academic Career Progression (2011 – Present)"}
              </span>
            </span>
            <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#071932]">
              {lang === "ar"
                ? "المسيرة المهنية والقيادية"
                : "Career Timeline & Clinical Milestones"}
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            {/* Vertical Timeline (7 Cols) */}
            <div className="lg:col-span-7">
              <div className="relative border-s-2 border-slate-200 ps-6 sm:ps-8 space-y-6">
                {CAREER_TIMELINE.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="relative"
                  >
                    {/* Timeline Node Dot */}
                    <span
                      className={cn(
                        "absolute -start-[33px] sm:-start-[41px] top-5 flex size-4 items-center justify-center rounded-full ring-4 ring-white",
                        item.isCurrent
                          ? "bg-[#0D9488] shadow-md shadow-[#0D9488]/40"
                          : "bg-[#C89D54]"
                      )}
                    />

                    <div
                      className={cn(
                        "rounded-3xl border p-5 sm:p-6 transition-all duration-300 hover:shadow-md",
                        item.isCurrent
                          ? "border-teal-200/80 bg-gradient-to-br from-teal-50/40 via-white to-slate-50/60"
                          : "border-slate-200/80 bg-slate-50/50 hover:bg-white"
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#071932] px-3 py-1 text-xs font-extrabold text-[#F3D49B]">
                          {t(item.period)}
                        </span>
                        <span className="rounded-full border border-slate-200 bg-white px-3 py-0.5 text-xs font-bold text-[#0D9488]">
                          {t(item.badge)}
                        </span>
                      </div>
                      <h3 className="mt-3 text-base sm:text-lg font-extrabold text-[#071932]">
                        {t(item.role)}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm font-bold text-[#0F766E]">
                        {t(item.institution)}
                      </p>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
                        {t(item.details)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Experience Highlights + Teaching + Courses (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              {/* 7 Professional Experience Highlights */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="rounded-3xl border border-slate-200/80 bg-slate-50/70 p-6 sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-2xl bg-[#071932] text-[#E5BE77]">
                    <Sparkles className="size-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#071932]">
                    {lang === "ar"
                      ? "أبرز المهام والخبرات الإكلينيكية"
                      : "Professional Experience Highlights"}
                  </h3>
                </div>
                <ul className="mt-4 space-y-3">
                  {EXPERIENCE_HIGHLIGHTS.map((hl, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 text-[#0D9488] shrink-0" />
                      <span>{t(hl)}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Teaching & Conferences */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-2xl bg-teal-500/15 text-[#0D9488]">
                    <Mic2 className="size-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#071932]">
                    {lang === "ar"
                      ? "التدريس الإكلينيكي والمؤتمرات الدولية"
                      : "Teaching, Live Surgeries & Conferences"}
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {TEACHING_ACTIVITIES.map((act, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-slate-600"
                    >
                      <span className="mt-1.5 size-1.5 rounded-full bg-[#C89D54] shrink-0" />
                      <span>{t(act)}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* 9 Selected Courses & Workshops */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="rounded-3xl border border-amber-200/70 bg-gradient-to-br from-amber-50/60 via-white to-slate-50 p-6 sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-2xl bg-[#C89D54]/20 text-[#9A6F26]">
                    <GraduationCap className="size-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#071932]">
                    {lang === "ar"
                      ? "الدورات الجراحية وورش العمل المتقدمة"
                      : "Selected Surgical Courses & Workshops"}
                  </h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {ACADEMIC_COURSES.map((course, idx) => (
                    <span
                      key={idx}
                      className="rounded-xl border border-amber-200/80 bg-white px-3 py-1.5 text-xs font-bold text-[#071932] shadow-2xs"
                    >
                      {t(course)}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Medical Education & Professional Outreach Hub (Page 3 of CV) */}
      <section
        id="education-hub"
        className="relative overflow-hidden bg-[#06152B] py-16 sm:py-24 text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -top-24 end-1/4 h-80 w-80 rounded-full bg-[#0D9488]/20 blur-[120px]" />
          <div className="absolute bottom-0 start-1/4 h-80 w-80 rounded-full bg-[#C89D54]/15 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C89D54]/40 bg-[#C89D54]/12 px-4 py-1 text-xs sm:text-sm font-bold text-[#F3D49B]">
              <BookOpen className="size-4" />
              <span>
                {lang === "ar"
                  ? "الريادة الرقمية في التعليم الطبي والتوعية الصحية"
                  : "Digital Medical Education & Professional Outreach"}
              </span>
            </span>
            <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              {lang === "ar"
                ? "منصات علمية يتابعها أكثر من 5,300 طبيب وجراح"
                : "Trusted Educational Platforms Reaching 5,300+ ENT Doctors"}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300">
              {lang === "ar"
                ? "إلى جانب عمله الإكلينيكي والجراحي، يقود د. إسلام كريمة منصات تعليمية تخصصية لتدريب أطباء الأنف والأذن والحنجرة ونشر الوعي الصحي السليم للمجتمع."
                : "Beyond the operating room, Dr. Eslam leads specialized surgical education channels training thousands of ENT physicians alongside public health awareness."}
            </p>
          </motion.div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DIGITAL_CHANNELS.map((ch, idx) => {
              const PlatformIcon =
                ch.platform === "telegram"
                  ? Send
                  : ch.platform === "youtube"
                  ? Youtube
                  : Facebook;

              return (
                <motion.a
                  key={ch.id}
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  className="group flex flex-col justify-between rounded-3xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#C89D54]/50 hover:bg-white/[0.1]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={cn(
                          "flex size-12 items-center justify-center rounded-2xl text-white shadow-lg",
                          ch.platform === "telegram" && "bg-[#0284C7]",
                          ch.platform === "youtube" && "bg-[#DC2626]",
                          ch.platform === "facebook" && "bg-[#2563EB]"
                        )}
                      >
                        <PlatformIcon className="size-5" />
                      </div>
                      <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-extrabold text-[#F3D49B]">
                        {t(ch.badge)}
                      </span>
                    </div>

                    <h3 className="mt-4 text-base sm:text-lg font-extrabold text-white group-hover:text-[#F3D49B] transition-colors">
                      {t(ch.title)}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#5EEAD4]">
                      {t(ch.subtitle)}
                    </p>
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-300">
                      {t(ch.description)}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-2 text-xs font-bold text-[#E5BE77]">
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
