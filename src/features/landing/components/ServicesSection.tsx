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

  // Each specialty takes its square accent color from the clinic logo
  const categories = [
    {
      id: "rhinology",
      num: "01",
      squareColor: "bg-[#D8BD4E]",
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
      squareColor: "bg-[#0B3BDB]",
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
      squareColor: "bg-[#081554] dark:bg-[#F5F4EE]",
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
      squareColor: "bg-[#0B3BDB]",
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
      squareColor: "bg-[#D8BD4E]",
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
      className="border-t border-[#081554]/14 bg-[#E3E6F1]/55 py-20 lg:py-28 dark:border-[#F5F4EE]/14 dark:bg-[#0B1346]/65"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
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
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#565D7D] dark:text-[#A7ABB5]">
            {t("subtitle")}
          </p>
        </motion.div>

        {/* Animated Underline Filter Tabs */}
        <div className="mt-10 border-b border-[#081554]/15 dark:border-[#F5F4EE]/15 -mx-5 px-5 sm:mx-0 sm:px-0">
          <div className="no-scrollbar flex items-center gap-6 sm:gap-8 overflow-x-auto">
            {[{ id: "all", label: t("tabAll") }, ...categories.map((c) => ({ id: c.id, label: c.tabLabel }))].map(
              (tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "relative shrink-0 pb-3.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer",
                      active
                        ? "text-[#081554] font-semibold dark:text-[#F5F4EE]"
                        : "text-[#565D7D] hover:text-[#081554] dark:text-[#A7ABB5] dark:hover:text-[#F5F4EE]"
                    )}
                  >
                    {tab.label}
                    {active && (
                      <motion.span
                        layoutId="serviceTabIndicator"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#0B3BDB] dark:bg-[#D8BD4E]"
                      />
                    )}
                  </button>
                );
              }
            )}
          </div>
        </div>

        {/* Specialty Prospectus Rows */}
        <div className="divide-y divide-[#081554]/15 dark:divide-[#F5F4EE]/15">
          {visibleCategories.map((cat) => (
            <motion.article
              key={cat.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, ease: CALM_EASE }}
              className="py-10 lg:py-14 first:pt-10 last:pb-0"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                {/* Specialty Overview (5 Cols) */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      {/* Logo Square Accent */}
                      <span
                        aria-hidden="true"
                        className={cn("size-3.5 rounded-[4px]", cat.squareColor)}
                      />
                      <span
                        dir="ltr"
                        className="font-mono text-xs font-semibold text-[#081554] dark:text-[#F5F4EE]"
                      >
                        {cat.num}
                      </span>
                      <span className="h-px w-6 bg-[#081554]/20 dark:bg-[#F5F4EE]/20" />
                      <span className="text-xs font-medium text-[#565D7D] dark:text-[#A7ABB5]">
                        {cat.tag}
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-xl sm:text-2xl lg:text-[28px] font-bold tracking-tight text-[#081554] dark:text-[#F5F4EE]">
                      {cat.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm font-semibold text-[#0B3BDB] dark:text-[#D8BD4E]">
                      {cat.subtitle}
                    </p>
                    <p className="mt-3.5 text-sm leading-relaxed text-[#565D7D] dark:text-[#A7ABB5]">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => bookSpecificService(cat.title)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#081554] underline decoration-[#D8BD4E] decoration-2 underline-offset-8 transition-colors hover:text-[#0B3BDB] dark:text-[#F5F4EE] dark:hover:text-[#D8BD4E] cursor-pointer"
                    >
                      <span>{t("bookSpecialty")}</span>
                      <ArrowUpRight className="size-4" />
                    </button>
                  </div>
                </div>

                {/* Hairline Procedure Directory (7 Cols) */}
                <div className="lg:col-span-7">
                  <div className="grid gap-x-8 sm:grid-cols-2 border-t border-[#081554]/15 dark:border-[#F5F4EE]/15">
                    {cat.procedures.map((proc, pIdx) => (
                      <button
                        key={pIdx}
                        type="button"
                        onClick={() =>
                          bookSpecificService(`${proc.name} (${proc.term})`)
                        }
                        className="group flex items-start justify-between gap-3 border-b border-[#081554]/15 py-3.5 text-start transition-colors hover:bg-[#F5F4EE]/75 dark:border-[#F5F4EE]/15 dark:hover:bg-[#050B2E]/50 px-2.5 -mx-2.5 rounded-lg cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-medium text-[#081554] group-hover:text-[#0B3BDB] dark:text-[#F5F4EE] dark:group-hover:text-[#D8BD4E]">
                            {proc.name}
                          </p>
                          <p
                            dir="ltr"
                            className="mt-0.5 font-mono text-[11px] text-[#565D7D] dark:text-[#A7ABB5] text-start"
                          >
                            {proc.term}
                          </p>
                        </div>
                        <ArrowUpRight className="mt-0.5 size-3.5 shrink-0 text-[#565D7D]/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0B3BDB] dark:text-[#A7ABB5]/50 dark:group-hover:text-[#D8BD4E]" />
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
