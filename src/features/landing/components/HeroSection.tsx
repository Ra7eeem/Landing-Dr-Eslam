"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  Award,
  BadgeCheck,
  CalendarCheck,
  CheckCircle2,
  FileDown,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { DR_ESLAM_CONTACT } from "@/data/dr-eslam-data";

export function HeroSection() {
  const t = useTranslations("Hero");

  const pillars = [t("pillar1"), t("pillar2"), t("pillar3"), t("pillar4")];
  const whatsappMsg = encodeURIComponent(t("whatsappDefaultMsg"));

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-br from-[#0B1A4F] via-[#0A164E] to-[#061038] pt-24 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28 text-white"
    >
      {/* Ambient Royal Blue & Gold Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-12 -end-20 h-96 w-96 rounded-full bg-[#1D4ED8]/30 blur-[110px]" />
        <div className="absolute bottom-8 start-6 h-80 w-80 rounded-full bg-[#F5B800]/18 blur-[110px]" />
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.9) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Text & Conversion Column */}
          <div className="lg:col-span-7 order-2 lg:order-1 text-center lg:text-start">
            {/* Live Kicker Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 rounded-full border border-[#F5B800]/40 bg-[#F5B800]/12 px-4 py-1.5 text-xs sm:text-sm font-bold text-[#FDE08D] backdrop-blur-sm"
            >
              <Sparkles className="size-3.5 text-[#F5B800] shrink-0" />
              <span>{t("topPill")}</span>
            </motion.div>

            {/* Doctor Full Name */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06 }}
              className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl lg:text-[3.3rem] lg:leading-[1.15]"
            >
              {t("name")}
            </motion.h1>

            {/* Consultant Title */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.12 }}
              className="mt-3 text-lg sm:text-2xl font-extrabold text-[#F5B800]"
            >
              {t("title")}
            </motion.p>

            {/* 4 Pillars from CV */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.18 }}
              className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2"
            >
              {pillars.map((pillar, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3.5 py-1 text-xs sm:text-sm font-semibold text-slate-100 backdrop-blur-sm"
                >
                  <span className="size-1.5 rounded-full bg-[#F5B800]" />
                  {pillar}
                </span>
              ))}
            </motion.div>

            {/* Executive Summary */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.24 }}
              className="mt-5 max-w-2xl mx-auto lg:mx-0 text-sm sm:text-base lg:text-lg leading-relaxed text-white/82"
            >
              {t("bioSummary")}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.3 }}
              className="mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3"
            >
              <a
                href="#booking"
                className="inline-flex h-13 items-center justify-center gap-2.5 rounded-2xl sm:rounded-full bg-[#F5B800] px-7 text-base font-black text-[#0A164E] shadow-xl shadow-[#F5B800]/25 transition-all duration-200 hover:bg-amber-400 hover:scale-[1.02] active:scale-[0.98]"
              >
                <CalendarCheck className="size-5 stroke-[2.4]" />
                <span>{t("primaryCta")}</span>
              </a>

              <a
                href={`https://wa.me/${DR_ESLAM_CONTACT.whatsappNumber}?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2.5 rounded-2xl sm:rounded-full border border-emerald-400/30 bg-[#16A34A] px-6 text-base font-bold text-white shadow-lg shadow-emerald-950/30 transition-all duration-200 hover:bg-[#15803D] hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageCircle className="size-5" />
                <span>{t("whatsappCta")}</span>
              </a>

              <a
                href="/cv/Dr-Eslam-Karima-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-2xl sm:rounded-full border border-white/25 bg-white/10 px-5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/18 active:scale-[0.98]"
              >
                <FileDown className="size-4 text-[#F5B800]" />
                <span>{t("cvCta")}</span>
              </a>
            </motion.div>

            {/* 3 Quick Credential Cards */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36 }}
              className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-start"
            >
              <div className="flex items-center gap-2.5 rounded-2xl border border-white/12 bg-white/[0.06] px-3.5 py-2.5 backdrop-blur-sm">
                <Award className="size-5 text-[#F5B800] shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-white truncate">
                    {t("highlight1Title")}
                  </p>
                  <p className="text-[11px] text-slate-300 truncate">
                    {t("highlight1Sub")}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 rounded-2xl border border-white/12 bg-white/[0.06] px-3.5 py-2.5 backdrop-blur-sm">
                <BadgeCheck className="size-5 text-[#38BDF8] shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-white truncate">
                    {t("highlight2Title")}
                  </p>
                  <p className="text-[11px] text-slate-300 truncate">
                    {t("highlight2Sub")}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 rounded-2xl border border-white/12 bg-white/[0.06] px-3.5 py-2.5 backdrop-blur-sm">
                <MapPin className="size-5 text-[#F5B800] shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-white truncate">
                    {t("highlight3Title")}
                  </p>
                  <p className="text-[11px] text-slate-300 truncate" dir="ltr">
                    {DR_ESLAM_CONTACT.phoneDisplay}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Extracted Hero Section Photo (`/profile-doctor.png` + `/background-landing.svg`) */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[290px] sm:max-w-[380px] lg:max-w-[430px] aspect-[560/710] mx-auto select-none"
            >
              {/* Extracted Geometric Curved Backdrop (`/background-landing.svg`) */}
              <Image
                src="/background-landing.svg"
                alt=""
                fill
                unoptimized
                preload
                className="object-contain pointer-events-none select-none z-0"
              />

              {/* Extracted Transparent Doctor Hero Photo (`/profile-doctor.png`) aligned to SVG */}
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
                  sizes="(max-width: 640px) 290px, (max-width: 1024px) 380px, 430px"
                  className="object-contain object-bottom drop-shadow-[0_22px_36px_rgba(0,0,0,0.45)]"
                />
              </div>

              {/* Floating Badge 1: SCFHS Consultant */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 4.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="hidden sm:flex absolute -start-5 top-8 z-20 items-center gap-2.5 rounded-2xl border border-emerald-400/40 bg-[#07133D]/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md"
              >
                <div className="flex size-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
                  <ShieldCheck className="size-5" />
                </div>
                <div className="text-start">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">
                    {t("scfhsFloatTop")}
                  </p>
                  <p className="text-xs font-extrabold text-white">
                    {t("scfhsFloatTitle")}
                  </p>
                </div>
              </motion.div>

              {/* Floating Badge 2: DataFlow Verified */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{
                  duration: 4.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.6,
                }}
                className="hidden sm:flex absolute -end-4 bottom-8 z-20 items-center gap-2.5 rounded-2xl border border-[#F5B800]/50 bg-[#07133D]/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md"
              >
                <div className="flex size-9 items-center justify-center rounded-xl bg-[#F5B800]/20 text-[#F5B800]">
                  <CheckCircle2 className="size-5" />
                </div>
                <div className="text-start">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#F5B800]">
                    {t("dataflowFloatTop")}
                  </p>
                  <p
                    dir="ltr"
                    className="text-[11px] font-mono font-bold text-slate-200"
                  >
                    ID: {DR_ESLAM_CONTACT.dataflowId}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
