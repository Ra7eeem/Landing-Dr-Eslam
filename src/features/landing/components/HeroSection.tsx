"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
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
import { DR_ESLAM_CONTACT, HERO_CONTENT } from "@/data/dr-eslam-data";
import { useLanguage } from "../context/LanguageContext";

export function HeroSection() {
  const { lang, t } = useLanguage();

  const whatsappMsg = encodeURIComponent(
    lang === "ar"
      ? "مرحباً عيادة د. إسلام عبد الله كريمة، أرغب في الاستفسار وحجز موعد كشف."
      : "Hello Dr. Eslam Karima's Clinic, I would like to book an ENT consultation."
  );

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#06152B] pt-24 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28 text-white"
    >
      {/* Subtle Architectural Luxury Mesh & Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-36 start-1/4 h-[440px] w-[440px] rounded-full bg-[#0D9488]/22 blur-[120px]" />
        <div className="absolute top-1/3 -end-24 h-[420px] w-[420px] rounded-full bg-[#C89D54]/18 blur-[130px]" />
        <div className="absolute bottom-0 start-0 h-[320px] w-[320px] rounded-full bg-[#1D4ED8]/15 blur-[110px]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Text & Conversion Column */}
          <div className="lg:col-span-7 order-2 lg:order-1 text-center lg:text-start">
            {/* Top Accreditation Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 rounded-full border border-[#C89D54]/40 bg-[#C89D54]/12 px-4 py-1.5 text-xs sm:text-sm font-bold text-[#F3D49B] backdrop-blur-sm"
            >
              <Sparkles className="size-3.5 text-[#E5BE77] shrink-0" />
              <span>{t(HERO_CONTENT.topPill)}</span>
            </motion.div>

            {/* Doctor Name */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.16]"
            >
              {t(HERO_CONTENT.name)}
            </motion.h1>

            {/* Consultant Title */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-3 bg-gradient-to-r from-[#5EEAD4] via-[#E5BE77] to-[#F3D49B] bg-clip-text text-lg sm:text-2xl font-bold text-transparent"
            >
              {t(HERO_CONTENT.title)}
            </motion.p>

            {/* 4 Pillars from CV */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2"
            >
              {HERO_CONTENT.pillars.map((pillar, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/14 bg-white/7 px-3 py-1 text-xs sm:text-sm font-semibold text-slate-200 backdrop-blur-sm"
                >
                  <span className="size-1.5 rounded-full bg-[#2DD4BF]" />
                  {t(pillar)}
                </span>
              ))}
            </motion.div>

            {/* Executive Value Proposition */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="mt-5 max-w-2xl mx-auto lg:mx-0 text-sm sm:text-base lg:text-lg leading-relaxed text-slate-300"
            >
              {t(HERO_CONTENT.bioSummary)}
            </motion.p>

            {/* High-Impact CTA Suite */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3"
            >
              <a
                href="#booking"
                className="group inline-flex h-13 items-center justify-center gap-2.5 rounded-2xl sm:rounded-full bg-gradient-to-r from-[#C89D54] via-[#DFB66C] to-[#ECC985] px-7 text-base font-extrabold text-[#06152B] shadow-xl shadow-[#C89D54]/25 transition-all duration-200 hover:scale-[1.02] hover:brightness-105 active:scale-[0.98]"
              >
                <CalendarCheck className="size-5 stroke-[2.3]" />
                <span>{t(HERO_CONTENT.primaryCta)}</span>
              </a>

              <a
                href={`https://wa.me/${DR_ESLAM_CONTACT.whatsappNumber}?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2.5 rounded-2xl sm:rounded-full border border-emerald-400/30 bg-[#16A34A] px-6 text-base font-bold text-white shadow-lg shadow-emerald-900/30 transition-all duration-200 hover:bg-[#15803D] hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageCircle className="size-5" />
                <span>{t(HERO_CONTENT.whatsappCta)}</span>
              </a>

              <a
                href="/cv/Dr-Eslam-Karima-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-2xl sm:rounded-full border border-white/20 bg-white/8 px-5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/15 active:scale-[0.98]"
              >
                <FileDown className="size-4 text-[#E5BE77]" />
                <span>
                  {lang === "ar" ? "السيرة الذاتية PDF" : "Official CV"}
                </span>
              </a>
            </motion.div>

            {/* Instant Trust Highlights Strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38 }}
              className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-start"
            >
              <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.05] px-3.5 py-2.5 backdrop-blur-sm">
                <Award className="size-5 text-[#E5BE77] shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-white truncate">
                    {lang === "ar"
                      ? "طب قصر العيني – جامعة القاهرة"
                      : "Cairo University Medicine"}
                  </p>
                  <p className="text-[11px] text-slate-300 truncate">
                    {lang === "ar"
                      ? "جيد جداً مع مرتبة الشرف (2010)"
                      : "Very Good with Honors (2010)"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.05] px-3.5 py-2.5 backdrop-blur-sm">
                <BadgeCheck className="size-5 text-[#2DD4BF] shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-white truncate">
                    {lang === "ar"
                      ? "الزمالة المصرية (ديسمبر 2020)"
                      : "Egyptian ENT Fellowship"}
                  </p>
                  <p className="text-[11px] text-slate-300 truncate">
                    {lang === "ar"
                      ? "مدرب معتمد رقم 7410"
                      : "Official Trainer No. 7410"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.05] px-3.5 py-2.5 backdrop-blur-sm">
                <MapPin className="size-5 text-[#5EEAD4] shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-white truncate">
                    {lang === "ar" ? "كفر الشيخ، مصر" : "Kafr El-Sheikh, Egypt"}
                  </p>
                  <p className="text-[11px] text-slate-300 truncate" dir="ltr">
                    {DR_ESLAM_CONTACT.phoneDisplay}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Doctor Portrait Luxury Frame Column */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto max-w-[300px] sm:max-w-[360px] lg:max-w-[400px]"
            >
              {/* Decorative Gold Halo Ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2.6rem] bg-gradient-to-tr from-[#0D9488]/40 via-[#C89D54]/50 to-white/20 blur-xl opacity-75"
              />

              {/* Main Luxury Portrait Card */}
              <div className="relative overflow-hidden rounded-[2.25rem] border-2 border-[#C89D54]/55 bg-gradient-to-b from-white via-slate-50 to-slate-100 p-2.5 shadow-2xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.8rem] bg-white">
                  <Image
                    src="/images/dr-eslam-portrait.png"
                    alt={t(HERO_CONTENT.name)}
                    fill
                    preload
                    fetchPriority="high"
                    quality={95}
                    sizes="(max-width: 640px) 300px, (max-width: 1024px) 360px, 400px"
                    className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />

                  {/* Subtle Bottom Name Gradient Overlay */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06152B]/95 via-[#06152B]/60 to-transparent pt-14 pb-3.5 px-4 text-white">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                          <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          {lang === "ar"
                            ? "متاح لحجز الاستشارات"
                            : "Accepting Consultations"}
                        </span>
                        <p className="mt-1 text-sm font-extrabold text-white">
                          {lang === "ar"
                            ? "نائب رئيس قسم الأنف والأذن"
                            : "Deputy Head of ENT Dept."}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-[#C89D54] px-3 py-1.5 text-center text-[#06152B] shadow-md">
                        <p className="text-base font-black leading-none">13+</p>
                        <p className="text-[10px] font-bold leading-tight">
                          {lang === "ar" ? "عاماً خبرة" : "Yrs Exp."}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: SCFHS Consultant (GPU transform only) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="hidden sm:flex absolute -start-7 top-7 items-center gap-2.5 rounded-2xl border border-emerald-400/35 bg-[#071F3A]/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md"
              >
                <div className="flex size-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
                  <ShieldCheck className="size-5" />
                </div>
                <div className="text-start">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                    SCFHS • VALID & ACTIVE
                  </p>
                  <p className="text-xs font-extrabold text-white">
                    {lang === "ar"
                      ? "استشاري معتمد بالسعودية"
                      : "Consultant ENT (Saudi)"}
                  </p>
                </div>
              </motion.div>

              {/* Floating Badge 2: DataFlow Verified */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.6,
                }}
                className="hidden sm:flex absolute -end-6 bottom-24 items-center gap-2.5 rounded-2xl border border-[#C89D54]/45 bg-[#071F3A]/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md"
              >
                <div className="flex size-9 items-center justify-center rounded-xl bg-[#C89D54]/20 text-[#E5BE77]">
                  <CheckCircle2 className="size-5" />
                </div>
                <div className="text-start">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#E5BE77]">
                    DATAFLOW VERIFIED
                  </p>
                  <p className="text-[11px] font-mono font-semibold text-slate-200">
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
