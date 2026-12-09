"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Calendar, MessageCircle } from "lucide-react";
import { DR_ESLAM_CONTACT } from "@/data/dr-eslam-data";

const CALM_EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const t = useTranslations("Hero");

  const pillars = [t("pillar1"), t("pillar2"), t("pillar3"), t("pillar4")];
  const whatsappMsg = encodeURIComponent(t("whatsappDefaultMsg"));

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#F5F4EE] dark:bg-[#050B2E] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Logical Mobile Order: Copy & Primary WhatsApp/Booking CTAs FIRST (order-1) */}
          <div className="lg:col-span-7 order-1 text-start">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: CALM_EASE }}
              className="inline-flex items-center gap-2.5 text-xs font-semibold text-[#565D7D] dark:text-[#A7ABB5]"
            >
              <span className="size-2 rounded-full bg-[#D8BD4E]" />
              <span>{t("topPill")}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: CALM_EASE }}
              className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[#081554] dark:text-[#F5F4EE] sm:text-5xl xl:text-[3.55rem] xl:leading-[1.15]"
            >
              {t("name")}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: CALM_EASE }}
              className="mt-3 text-lg sm:text-xl font-semibold text-[#0B3BDB] dark:text-[#D8BD4E]"
            >
              {t("title")}
            </motion.p>

            {/* Editorial Inline Pillars */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: CALM_EASE }}
              className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm font-medium text-[#565D7D] dark:text-[#A7ABB5]"
            >
              {pillars.map((pillar, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="text-[#081554]/25 dark:text-[#F5F4EE]/25"
                    >
                      ·
                    </span>
                  )}
                  <span>{pillar}</span>
                </React.Fragment>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: CALM_EASE }}
              className="mt-6 max-w-2xl text-base sm:text-[18px] leading-[1.8] text-[#565D7D] dark:text-[#A7ABB5]"
            >
              {t("bioSummary")}
            </motion.p>

            {/* Primary Actions: WhatsApp-Powered Booking & Direct WhatsApp */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: CALM_EASE }}
              className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-5"
            >
              <a
                href="#booking"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#081554] px-8 text-sm sm:text-base font-semibold text-[#F5F4EE] transition-opacity duration-200 hover:opacity-90 dark:bg-[#D8BD4E] dark:text-[#081554]"
              >
                <Calendar className="size-4" />
                <span>{t("primaryCta")}</span>
              </a>

              <a
                href={`https://wa.me/${DR_ESLAM_CONTACT.whatsappNumber}?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#081554]/20 bg-white px-6 text-sm sm:text-base font-semibold text-[#081554] underline decoration-[#D8BD4E] decoration-2 underline-offset-4 transition-colors hover:border-[#0B3BDB] dark:border-[#F5F4EE]/20 dark:bg-[#0B1346] dark:text-[#F5F4EE] dark:hover:border-[#D8BD4E]"
              >
                <MessageCircle className="size-4 text-[#0B3BDB] dark:text-[#D8BD4E]" />
                <span>{t("whatsappCta")}</span>
              </a>

              <a
                href="/cv/Dr-Eslam-Karima-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center sm:justify-start gap-1 px-2 text-sm font-medium text-[#565D7D] transition-colors hover:text-[#081554] dark:text-[#A7ABB5] dark:hover:text-[#F5F4EE]"
              >
                <span>{t("cvCta")}</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </motion.div>

            {/* Hairline Academic & Location Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3, ease: CALM_EASE }}
              className="mt-10 border-t border-[#081554]/14 pt-6 dark:border-[#F5F4EE]/14"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
                <div>
                  <p className="text-sm font-semibold text-[#081554] dark:text-[#F5F4EE]">
                    {t("highlight1Title")}
                  </p>
                  <p className="mt-0.5 text-xs text-[#565D7D] dark:text-[#A7ABB5]">
                    {t("highlight1Sub")}
                  </p>
                </div>

                <div className="sm:border-s sm:border-[#081554]/14 sm:ps-6 dark:sm:border-[#F5F4EE]/14">
                  <p className="text-sm font-semibold text-[#081554] dark:text-[#F5F4EE]">
                    {t("highlight2Title")}
                  </p>
                  <p className="mt-0.5 text-xs text-[#565D7D] dark:text-[#A7ABB5]">
                    {t("highlight2Sub")}
                  </p>
                </div>

                <div className="sm:border-s sm:border-[#081554]/14 sm:ps-6 dark:sm:border-[#F5F4EE]/14">
                  <p className="text-sm font-semibold text-[#081554] dark:text-[#F5F4EE]">
                    {t("highlight3Title")}
                  </p>
                  <p
                    dir="ltr"
                    className="mt-0.5 text-xs font-mono text-[#565D7D] dark:text-[#A7ABB5] text-start"
                  >
                    {DR_ESLAM_CONTACT.phoneDisplay}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Clean Studio Portrait Frame (Soft Mist in Light Mode, Deep in Dark Mode — Zero Cluttered Boxes) */}
          <div className="lg:col-span-5 order-2 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, ease: CALM_EASE }}
              className="w-full max-w-[310px] sm:max-w-[370px] xl:max-w-[420px]"
            >
              <div className="overflow-hidden rounded-[28px] border border-[#081554]/12 bg-white p-3 dark:border-[#F5F4EE]/15 dark:bg-[#0B1346]">
                <div className="relative aspect-[520/620] w-full overflow-hidden rounded-[20px] bg-gradient-to-b from-[#E3E6F1] via-[#EAECEF] to-[#D7DCEB] dark:from-[#0B1346] dark:via-[#081554] dark:to-[#050B2E]">
                  {/* Subtle Top-Corner Accent Line */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#081554] via-[#0B3BDB] to-[#D8BD4E] opacity-75"
                  />

                  <Image
                    src="/profile-doctor.png"
                    alt={t("portraitAlt")}
                    fill
                    preload
                    fetchPriority="high"
                    quality={95}
                    sizes="(max-width: 640px) 310px, (max-width: 1280px) 370px, 420px"
                    className="object-contain object-bottom pt-4"
                  />
                </div>

                {/* Quiet Static Caption Ledger Beneath Portrait */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1.5 pb-0.5 text-[11px] font-medium text-[#565D7D] dark:text-[#A7ABB5]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-[#D8BD4E]" />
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
