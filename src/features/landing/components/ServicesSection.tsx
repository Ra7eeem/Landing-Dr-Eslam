"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { useLandingContext } from "../context/BookingAndTransitionContext";
import { cn } from "@/shared/lib/utils";

const CALM_EASE = [0.22, 1, 0.36, 1] as const;

export function ServicesSection() {
  const t = useTranslations("Services");
  const { bookSpecificService } = useLandingContext();
  const [activeTab, setActiveTab] = useState<string>("all");

  const categories = [
    {
      id: "rhinology",
      num: "01",
      tabLabel: t("tabRhinology"),
      title: t("categories.rhinology.title"),
      subtitle: t("categories.rhinology.subtitle"),
      tag: t("categories.rhinology.tag"),
      description: t("categories.rhinology.description"),
      procedures: [
        { term: "FESS", name: t("categories.rhinology.p1") },
        { term: "Septoplasty", name: t("categories.rhinology.p2") },
        { term: "Turbinoplasty", name: t("categories.rhinology.p3") },
        { term: "Nasal Polyposis", name: t("categories.rhinology.p4") },
        { term: "Endoscopic DCR", name: t("categories.rhinology.p5") },
        { term: "Epistaxis Control", name: t("categories.rhinology.p6") },
        { term: "Coblation / Functional", name: t("categories.rhinology.p7") },
      ],
    },
    {
      id: "otology",
      num: "02",
      tabLabel: t("tabOtology"),
      title: t("categories.otology.title"),
      subtitle: t("categories.otology.subtitle"),
      tag: t("categories.otology.tag"),
      description: t("categories.otology.description"),
      procedures: [
        { term: "Tympanoplasty", name: t("categories.otology.p1") },
        { term: "Mastoidectomy", name: t("categories.otology.p2") },
        { term: "Ossiculoplasty", name: t("categories.otology.p3") },
        { term: "Microscopic Otology", name: t("categories.otology.p4") },
        { term: "Endoscopic Otology", name: t("categories.otology.p5") },
      ],
    },
    {
      id: "sleep",
      num: "03",
      tabLabel: t("tabSleep"),
      title: t("categories.sleep.title"),
      subtitle: t("categories.sleep.subtitle"),
      tag: t("categories.sleep.tag"),
      description: t("categories.sleep.description"),
      procedures: [
        { term: "Coblation Plasma", name: t("categories.sleep.p1") },
        { term: "Tonsillectomy", name: t("categories.sleep.p2") },
        { term: "Adenoidectomy", name: t("categories.sleep.p3") },
        { term: "UPPP", name: t("categories.sleep.p4") },
        { term: "OSA Airway Surgery", name: t("categories.sleep.p5") },
      ],
    },
    {
      id: "headNeck",
      num: "04",
      tabLabel: t("tabHeadNeck"),
      title: t("categories.headNeck.title"),
      subtitle: t("categories.headNeck.subtitle"),
      tag: t("categories.headNeck.tag"),
      description: t("categories.headNeck.description"),
      procedures: [
        { term: "Neck Mass Excision", name: t("categories.headNeck.p1") },
        { term: "Thyroglossal Cyst", name: t("categories.headNeck.p2") },
        { term: "Salivary Gland", name: t("categories.headNeck.p3") },
        { term: "Head & Neck Tumors", name: t("categories.headNeck.p4") },
        { term: "Tracheostomy", name: t("categories.headNeck.p5") },
        { term: "Skull Base (Team)", name: t("categories.headNeck.p6") },
      ],
    },
    {
      id: "endoscopy",
      num: "05",
      tabLabel: t("tabEndoscopy"),
      title: t("categories.endoscopy.title"),
      subtitle: t("categories.endoscopy.subtitle"),
      tag: t("categories.endoscopy.tag"),
      description: t("categories.endoscopy.description"),
      procedures: [
        { term: "Nasal Endoscopy", name: t("categories.endoscopy.p1") },
        { term: "Flexible Laryngoscopy", name: t("categories.endoscopy.p2") },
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
      className="border-t border-slate-200/80 bg-white py-20 lg:py-32 dark:border-slate-800/80 dark:bg-[#0C121E]"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-8 lg:px-12">
        {/* Editorial Heading */}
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
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {t("subtitle")}
          </p>
        </motion.div>

        {/* Minimalist Editorial Underline Tabs */}
        <div className="mt-10 border-b border-slate-200/90 dark:border-slate-800/90 -mx-6 px-6 sm:mx-0 sm:px-0">
          <div className="no-scrollbar flex items-center gap-6 sm:gap-8 overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className={cn(
                "relative shrink-0 pb-3.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer",
                activeTab === "all"
                  ? "text-[#0F172A] font-semibold dark:text-white after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#0F766E] dark:after:bg-[#2DD4BF]"
                  : "text-slate-500 hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-slate-200"
              )}
            >
              {t("tabAll")}
            </button>

            {categories.map((cat) => {
              const active = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(cat.id)}
                  className={cn(
                    "relative shrink-0 pb-3.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer",
                    active
                      ? "text-[#0F172A] font-semibold dark:text-white after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#0F766E] dark:after:bg-[#2DD4BF]"
                      : "text-slate-500 hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-slate-200"
                  )}
                >
                  {cat.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Architectural Specialty Prospectus Rows */}
        <div className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
          {visibleCategories.map((cat) => (
            <motion.article
              key={cat.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, ease: CALM_EASE }}
              className="py-10 lg:py-14 first:pt-10 last:pb-0"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                {/* Specialty Overview (5 Cols) */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <span
                        dir="ltr"
                        className="font-mono text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]"
                      >
                        {cat.num}
                      </span>
                      <span className="h-px w-6 bg-slate-300 dark:bg-slate-700" />
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {cat.tag}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                      {cat.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                      {cat.subtitle}
                    </p>
                    <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => bookSpecificService(cat.title)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F172A] underline-offset-4 hover:text-[#0F766E] hover:underline dark:text-slate-100 dark:hover:text-[#2DD4BF] cursor-pointer"
                    >
                      <span>{t("bookSpecialty")}</span>
                      <ArrowUpRight className="size-4" />
                    </button>
                  </div>
                </div>

                {/* Clean Hairline Procedure Directory (7 Cols) */}
                <div className="lg:col-span-7">
                  <div className="grid gap-x-8 sm:grid-cols-2 border-t border-slate-200/80 dark:border-slate-800/80">
                    {cat.procedures.map((proc, pIdx) => (
                      <button
                        key={pIdx}
                        type="button"
                        onClick={() =>
                          bookSpecificService(`${proc.name} (${proc.term})`)
                        }
                        className="group flex items-start justify-between gap-3 border-b border-slate-200/80 py-3.5 text-start transition-colors hover:bg-slate-50/80 dark:border-slate-800/80 dark:hover:bg-slate-800/30 px-2 -mx-2 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-medium text-[#0F172A] group-hover:text-[#0F766E] dark:text-slate-200 dark:group-hover:text-[#2DD4BF]">
                            {proc.name}
                          </p>
                          <p
                            dir="ltr"
                            className="mt-0.5 font-mono text-[11px] text-slate-400 dark:text-slate-500 text-start"
                          >
                            {proc.term}
                          </p>
                        </div>
                        <ArrowUpRight className="mt-0.5 size-3.5 shrink-0 text-slate-300 transition-colors group-hover:text-[#0F766E] dark:text-slate-600 dark:group-hover:text-[#2DD4BF]" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
