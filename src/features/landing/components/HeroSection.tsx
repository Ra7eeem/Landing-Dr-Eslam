"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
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
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Logical Mobile Order: Text & Primary CTA FIRST (order-1), Portrait SECOND (order-2) */}
          <div className="lg:col-span-7 order-1 text-start">
            {/* Subtle Mustard Signal Pill */}
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold text-[#565D7D] dark:text-[#A7ABB5]">
              <span className="size-2 rounded-full bg-[#D8BD4E]" />
              <span>{t("topPill")}</span>
            </div>

            {/* Large Display Heading (Reem Kufi in Arabic) */}
            <h1 className="font-display mt-4 text-3xl font-bold tracking-tight text-[#081554] dark:text-[#F5F4EE] sm:text-5xl xl:text-[3.75rem] xl:leading-[1.08]">
              {t("name")}
            </h1>

            <p className="mt-3 text-lg sm:text-xl font-semibold text-[#0B3BDB] dark:text-[#D8BD4E]">
              {t("title")}
            </p>

            {/* Editorial Inline Pillars */}
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm font-medium text-[#565D7D] dark:text-[#A7ABB5]">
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
            </div>

            {/* Lead Paragraph */}
            <p className="mt-5 max-w-2xl text-base sm:text-[18px] leading-[1.85] text-[#565D7D] dark:text-[#A7ABB5]">
              {t("bioSummary")}
            </p>

            {/* Design System CTAs: Pill Button + Mustard-Underlined WhatsApp Link */}
            <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4 sm:gap-6">
              <a
                href="#booking"
                className="inline-flex h-13 items-center justify-center rounded-full bg-[#081554] px-9 text-base font-semibold text-[#F5F4EE] transition-opacity duration-200 hover:opacity-90 dark:bg-[#D8BD4E] dark:text-[#081554]"
              >
                {t("primaryCta")}
              </a>

              <a
                href={`https://wa.me/${DR_ESLAM_CONTACT.whatsappNumber}?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center sm:justify-start text-base font-medium text-[#081554] underline decoration-[#D8BD4E] decoration-[3px] underline-offset-8 transition-colors hover:text-[#0B3BDB] dark:text-[#F5F4EE] dark:hover:text-[#D8BD4E]"
              >
                {t("whatsappCta")}
              </a>

              <a
                href="/cv/Dr-Eslam-Karima-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center sm:justify-start gap-1 text-sm font-medium text-[#565D7D] transition-colors hover:text-[#081554] dark:text-[#A7ABB5] dark:hover:text-[#F5F4EE]"
              >
                <span>{t("cvCta")}</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>

            {/* Hairline Academic & Location Strip */}
            <div className="mt-10 border-t border-[#081554]/15 pt-6 dark:border-[#F5F4EE]/15">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
                <div>
                  <p className="text-sm font-semibold text-[#081554] dark:text-[#F5F4EE]">
                    {t("highlight1Title")}
                  </p>
                  <p className="mt-0.5 text-xs text-[#565D7D] dark:text-[#A7ABB5]">
                    {t("highlight1Sub")}
                  </p>
                </div>

                <div className="sm:border-s sm:border-[#081554]/15 sm:ps-6 dark:sm:border-[#F5F4EE]/15">
                  <p className="text-sm font-semibold text-[#081554] dark:text-[#F5F4EE]">
                    {t("highlight2Title")}
                  </p>
                  <p className="mt-0.5 text-xs text-[#565D7D] dark:text-[#A7ABB5]">
                    {t("highlight2Sub")}
                  </p>
                </div>

                <div className="sm:border-s sm:border-[#081554]/15 sm:ps-6 dark:sm:border-[#F5F4EE]/15">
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
            </div>
          </div>

          {/* Portrait Reveal Animation on Load (order-2 on mobile & desktop) */}
          <div className="lg:col-span-5 order-2 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: CALM_EASE }}
              className="w-full max-w-[290px] sm:max-w-[360px] xl:max-w-[420px]"
            >
              <div className="overflow-hidden rounded-[28px] border border-[#081554]/15 bg-[#E3E6F1] p-3 dark:border-[#F5F4EE]/15 dark:bg-[#0B1346]">
                <div className="relative aspect-[560/690] w-full overflow-hidden rounded-[22px] bg-[#081554] dark:bg-[#050B2E]">
                  <Image
                    src="/background-landing.svg"
                    alt=""
                    fill
                    unoptimized
                    preload
                    className="object-contain pointer-events-none select-none z-0 opacity-95"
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
                      sizes="(max-width: 640px) 290px, (max-width: 1280px) 360px, 420px"
                      className="object-contain object-bottom"
                    />
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1.5 text-[11px] font-medium text-[#565D7D] dark:text-[#A7ABB5]">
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
