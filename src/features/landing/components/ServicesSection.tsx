"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  ArrowUpRight,
  CalendarPlus,
  CheckCircle2,
  Ear,
  Layers,
  Moon,
  Scan,
  ShieldPlus,
  Wind,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useLandingContext } from "../context/BookingAndTransitionContext";
import { cn } from "@/shared/lib/utils";

export function ServicesSection() {
  const t = useTranslations("Services");
  const { bookSpecificService } = useLandingContext();
  const [activeTab, setActiveTab] = useState<string>("all");

  const categories = [
    {
      id: "rhinology",
      tabLabel: t("tabRhinology"),
      Icon: Wind,
      title: t("categories.rhinology.title"),
      subtitle: t("categories.rhinology.subtitle"),
      tag: t("categories.rhinology.tag"),
      description: t("categories.rhinology.description"),
      procedures: [
        { term: "FESS", name: t("categories.rhinology.p1") },
        { term: "Septoplasty", name: t("categories.rhinology.p2") },
        { term: "Turbinoplasty", name: t("categories.rhinology.p3") },
        { term: "Nasal Polyposis Surgery", name: t("categories.rhinology.p4") },
        { term: "Endoscopic DCR", name: t("categories.rhinology.p5") },
        { term: "Epistaxis Surgery", name: t("categories.rhinology.p6") },
        {
          term: "Coblation Nasal / Rhinoplasty",
          name: t("categories.rhinology.p7"),
        },
      ],
    },
    {
      id: "otology",
      tabLabel: t("tabOtology"),
      Icon: Ear,
      title: t("categories.otology.title"),
      subtitle: t("categories.otology.subtitle"),
      tag: t("categories.otology.tag"),
      description: t("categories.otology.description"),
      procedures: [
        { term: "Tympanoplasty", name: t("categories.otology.p1") },
        { term: "Mastoidectomy", name: t("categories.otology.p2") },
        { term: "Ossiculoplasty", name: t("categories.otology.p3") },
        { term: "Microscopic Ear Surgery", name: t("categories.otology.p4") },
        { term: "Endoscopic Ear Surgery", name: t("categories.otology.p5") },
      ],
    },
    {
      id: "sleep",
      tabLabel: t("tabSleep"),
      Icon: Moon,
      title: t("categories.sleep.title"),
      subtitle: t("categories.sleep.subtitle"),
      tag: t("categories.sleep.tag"),
      description: t("categories.sleep.description"),
      procedures: [
        { term: "Coblation Surgery", name: t("categories.sleep.p1") },
        { term: "Tonsillectomy", name: t("categories.sleep.p2") },
        { term: "Adenoidectomy", name: t("categories.sleep.p3") },
        { term: "UPPP", name: t("categories.sleep.p4") },
        {
          term: "Sleep-Disordered Breathing",
          name: t("categories.sleep.p5"),
        },
      ],
    },
    {
      id: "headNeck",
      tabLabel: t("tabHeadNeck"),
      Icon: ShieldPlus,
      title: t("categories.headNeck.title"),
      subtitle: t("categories.headNeck.subtitle"),
      tag: t("categories.headNeck.tag"),
      description: t("categories.headNeck.description"),
      procedures: [
        { term: "Neck Mass Surgery", name: t("categories.headNeck.p1") },
        { term: "Thyroglossal Duct Cyst", name: t("categories.headNeck.p2") },
        {
          term: "Salivary Gland Procedures",
          name: t("categories.headNeck.p3"),
        },
        { term: "Head & Neck Tumors", name: t("categories.headNeck.p4") },
        { term: "Tracheostomy", name: t("categories.headNeck.p5") },
        {
          term: "Skull Base Surgery (Team)",
          name: t("categories.headNeck.p6"),
        },
      ],
    },
    {
      id: "endoscopy",
      tabLabel: t("tabEndoscopy"),
      Icon: Scan,
      title: t("categories.endoscopy.title"),
      subtitle: t("categories.endoscopy.subtitle"),
      tag: t("categories.endoscopy.tag"),
      description: t("categories.endoscopy.description"),
      procedures: [
        { term: "Nasal Endoscopy", name: t("categories.endoscopy.p1") },
        {
          term: "Flexible Nasolaryngoscopy",
          name: t("categories.endoscopy.p2"),
        },
        { term: "Rigid Laryngoscopy", name: t("categories.endoscopy.p3") },
        { term: "Bronchoscopy", name: t("categories.endoscopy.p4") },
        { term: "Esophagoscopy", name: t("categories.endoscopy.p5") },
      ],
    },
  ];

  const visibleCategories =
    activeTab === "all"
      ? categories
      : categories.filter((cat) => cat.id === activeTab);

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-gradient-to-b from-slate-100/80 via-white to-slate-50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Clinic Logo Watermark Accent */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="flex flex-col items-center text-center relative"
        >
          <div className="hidden lg:block absolute end-0 top-1">
            <BrandLogo variant="dark" showText={false} size="md" href="#services" />
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1D4ED8]/20 bg-blue-50 px-4 py-1 text-xs sm:text-sm font-bold text-[#1D4ED8]">
            <Layers className="size-4" />
            <span>{t("kicker")}</span>
          </span>
          <h2 className="mt-3 text-2xl sm:text-4xl font-black tracking-tight text-[#0A164E]">
            {t("title")}
          </h2>
          <p className="mt-3 max-w-3xl text-sm sm:text-base text-slate-600">
            {t("subtitle")}
          </p>
        </motion.div>

        {/* Horizontal Scrollable Mobile Filter Pill Bar */}
        <div className="mt-8 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="no-scrollbar flex items-center sm:justify-center gap-2 overflow-x-auto pb-2">
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className={cn(
                "shrink-0 rounded-full px-4 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer",
                activeTab === "all"
                  ? "bg-[#0A164E] text-[#F5B800] shadow-md shadow-[#0A164E]/20"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-[#1D4ED8]/40"
              )}
            >
              {t("tabAll")}
            </button>

            {categories.map((cat) => {
              const Icon = cat.Icon;
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(cat.id)}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer",
                    isActive
                      ? "bg-gradient-to-r from-[#0A164E] to-[#1D4ED8] text-white shadow-md shadow-[#1D4ED8]/20"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-[#1D4ED8]/40"
                  )}
                >
                  <Icon className="size-4" />
                  <span>{cat.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Specialty Cards Grid */}
        <motion.div layout className="mt-8 grid gap-6 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((cat, idx) => {
              const Icon = cat.Icon;
              const isFullSpan =
                visibleCategories.length % 2 === 1 &&
                idx === visibleCategories.length - 1;

              return (
                <motion.article
                  layout
                  key={cat.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.32, delay: idx * 0.04 }}
                  className={cn(
                    "group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-sm transition-all duration-300 hover:border-[#1D4ED8]/45 hover:shadow-xl hover:shadow-[#0A164E]/[0.07]",
                    isFullSpan && "lg:col-span-2"
                  )}
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0A164E] to-[#1D4ED8] text-white shadow-md shadow-[#0A164E]/15 transition-transform duration-300 group-hover:scale-105">
                          <Icon className="size-6" />
                        </div>
                        <div>
                          <h3 className="text-lg sm:text-xl font-extrabold text-[#0A164E]">
                            {cat.title}
                          </h3>
                          <p className="text-xs sm:text-sm font-bold text-[#1D4ED8]">
                            {cat.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full border border-[#F5B800]/50 bg-amber-50 px-3 py-1 text-xs font-extrabold text-[#8E6600]">
                        {cat.tag}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {cat.description}
                    </p>

                    <div
                      className={cn(
                        "mt-5 grid gap-2.5",
                        isFullSpan
                          ? "sm:grid-cols-2 lg:grid-cols-3"
                          : "sm:grid-cols-2"
                      )}
                    >
                      {cat.procedures.map((proc, pIdx) => (
                        <button
                          key={pIdx}
                          type="button"
                          onClick={() =>
                            bookSpecificService(`${proc.name} (${proc.term})`)
                          }
                          className="group/proc flex flex-col justify-between rounded-2xl border border-slate-100 bg-slate-50/80 p-3 text-start transition-all hover:border-[#1D4ED8]/40 hover:bg-blue-50/40 cursor-pointer active:scale-[0.99]"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span
                              dir="ltr"
                              className="inline-flex items-center rounded-lg bg-[#0A164E]/[0.07] px-2 py-0.5 font-mono text-[11px] font-extrabold text-[#0A164E] transition-colors group-hover/proc:bg-[#1D4ED8] group-hover/proc:text-white"
                            >
                              {proc.term}
                            </span>
                            <ArrowUpRight className="size-3.5 text-slate-400 group-hover/proc:text-[#1D4ED8] shrink-0" />
                          </div>
                          <p className="mt-2 text-xs sm:text-[13px] font-bold text-slate-700 group-hover/proc:text-[#0A164E] leading-snug">
                            {proc.name}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                      <CheckCircle2 className="size-4 text-[#1D4ED8]" />
                      {t("tapHint")}
                    </span>
                    <button
                      type="button"
                      onClick={() => bookSpecificService(cat.title)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0A164E] px-4 py-2 text-xs font-bold text-[#F5B800] transition-all hover:bg-[#1D4ED8] hover:text-white cursor-pointer active:scale-95"
                    >
                      <CalendarPlus className="size-3.5" />
                      <span>{t("bookSpecialty")}</span>
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
