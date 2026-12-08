"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Calendar, FileText, MessageCircle } from "lucide-react";
import { DR_ESLAM_CONTACT } from "@/data/dr-eslam-data";

const CALM_EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const t = useTranslations("Hero");

  const pillars = [t("pillar1"), t("pillar2"), t("pillar3"), t("pillar4")];
  const whatsappMsg = encodeURIComponent(t("whatsappDefaultMsg"));

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#FAFAFA] dark:bg-[#090D16] pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7 order-2 lg:order-1 text-start">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: CALM_EASE }}
              className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wide text-[#0F766E] dark:text-[#2DD4BF]"
            >
              <span className="size-1.5 rounded-full bg-[#0F766E] dark:bg-[#2DD4BF]" />
              <span>{t("topPill")}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.05, ease: CALM_EASE }}
              className="mt-4 text-3xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] sm:text-5xl xl:text-[3.35rem] xl:leading-[1.14]"
            >
              {t("name")}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.1, ease: CALM_EASE }}
              className="mt-3 text-lg sm:text-xl font-medium text-[#0F766E] dark:text-[#2DD4BF]"
            >
              {t("title")}
            </motion.p>

            {/* Restrained Inline Editorial Roles */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15, ease: CALM_EASE }}
              className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400"
            >
              {pillars.map((pillar, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                      ·
                    </span>
                  )}
                  <span>{pillar}</span>
                </React.Fragment>
              ))}
            </motion.div>

            {/* Executive Narrative */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.2, ease: CALM_EASE }}
              className="mt-6 max-w-2xl text-base sm:text-[17px] leading-[1.75] text-slate-600 dark:text-slate-300"
            >
              {t("bioSummary")}
            </motion.p>

            {/* Calm Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.25, ease: CALM_EASE }}
              className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5"
            >
              <a
                href="#booking"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-xl bg-[#0F172A] px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#0F766E] dark:bg-[#F8FAFC] dark:text-[#090D16] dark:hover:bg-[#2DD4BF]"
              >
                <Calendar className="size-4" />
                <span>{t("primaryCta")}</span>
              </a>

              <a
                href={`https://wa.me/${DR_ESLAM_CONTACT.whatsappNumber}?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-300/90 bg-white px-6 text-sm font-semibold text-[#0F172A] transition-colors duration-200 hover:border-[#0F766E] hover:text-[#0F766E] dark:border-slate-700 dark:bg-[#111827] dark:text-slate-100 dark:hover:border-[#2DD4BF] dark:hover:text-[#2DD4BF]"
              >
                <MessageCircle className="size-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                <span>{t("whatsappCta")}</span>
              </a>

              <a
                href="/cv/Dr-Eslam-Karima-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center sm:justify-start gap-1.5 px-2 text-sm font-medium text-slate-500 underline-offset-4 transition-colors hover:text-[#0F172A] hover:underline dark:text-slate-400 dark:hover:text-white"
              >
                <FileText className="size-4" />
                <span>{t("cvCta")}</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </motion.div>

            {/* Hairline-Divided Academic Pedigree Strip (Zero Box Clutter) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32, ease: CALM_EASE }}
              className="mt-12 border-t border-slate-200/80 pt-7 dark:border-slate-800/80"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
                <div>
                  <p className="text-sm font-semibold text-[#0F172A] dark:text-slate-100">
                    {t("highlight1Title")}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {t("highlight1Sub")}
                  </p>
                </div>

                <div className="sm:border-s sm:border-slate-200/80 sm:ps-6 dark:sm:border-slate-800/80">
                  <p className="text-sm font-semibold text-[#0F172A] dark:text-slate-100">
                    {t("highlight2Title")}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {t("highlight2Sub")}
                  </p>
                </div>

                <div className="sm:border-s sm:border-slate-200/80 sm:ps-6 dark:sm:border-slate-800/80">
                  <p className="text-sm font-semibold text-[#0F172A] dark:text-slate-100">
                    {t("highlight3Title")}
                  </p>
                  <p
                    dir="ltr"
                    className="mt-0.5 text-xs font-mono text-slate-500 dark:text-slate-400 text-start"
                  >
                    {DR_ESLAM_CONTACT.phoneDisplay}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Poised Architectural Portrait Frame (Extracted Hero Visual) */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: CALM_EASE }}
              className="w-full max-w-[320px] sm:max-w-[380px] xl:max-w-[420px]"
            >
              <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3 dark:border-slate-800 dark:bg-[#111827]">
                <div className="relative aspect-[560/690] w-full overflow-hidden rounded-xl bg-slate-100/70 dark:bg-[#0D1320]">
                  <Image
                    src="/background-landing.svg"
                    alt=""
                    fill
                    unoptimized
                    preload
                    className="object-contain pointer-events-none select-none opacity-90 z-0"
                  />
                  <div
                    className="absolute top-0 bottom-0 z-10 pointer-events-none"
                    style={{
                      left: "5.357%",
                      width: "90.017%",
                      height: "100%",
                    }}
                  >
                    <Image
                      src="/profile-doctor.png"
                      alt={t("portraitAlt")}
                      fill
                      preload
                      fetchPriority="high"
                      quality={95}
                      sizes="(max-width: 640px) 320px, (max-width: 1280px) 380px, 420px"
                      className="object-contain object-bottom"
                    />
                  </div>
                </div>

                {/* Quiet Static Caption Ledger Beneath Portrait */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1.5 pt-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    {t("scfhsCaption")}
                  </span>
                  <span dir="ltr" className="font-mono text-[11px]">
                    PSV #{DR_ESLAM_CONTACT.dataflowId}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
