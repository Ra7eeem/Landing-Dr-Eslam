"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Copy } from "lucide-react";
import { toast } from "sonner";
import { DR_ESLAM_CONTACT } from "@/data/dr-eslam-data";

const CALM_EASE = [0.22, 1, 0.36, 1] as const;

export function AboutSection() {
  const t = useTranslations("About");

  const strengths = [
    t("strengths.k1"),
    t("strengths.k2"),
    t("strengths.k3"),
    t("strengths.k4"),
    t("strengths.k5"),
    t("strengths.k6"),
    t("strengths.k7"),
  ];

  const currentPositions = [
    { role: t("positions.p1.role"), place: t("positions.p1.place") },
    { role: t("positions.p2.role"), place: t("positions.p2.place") },
    { role: t("positions.p3.role"), place: t("positions.p3.place") },
    { role: t("positions.p4.role"), place: t("positions.p4.place") },
  ];

  const educationList = [
    {
      date: t("edu1.date"),
      honor: t("edu1.honor"),
      degree: t("edu1.degree"),
      institution: t("edu1.institution"),
    },
    {
      date: t("edu2.date"),
      honor: t("edu2.honor"),
      degree: t("edu2.degree"),
      institution: t("edu2.institution"),
    },
  ];

  const licensesList = [
    { label: t("licenses.l1"), number: `No. ${DR_ESLAM_CONTACT.mohLicense}` },
    {
      label: t("licenses.l2"),
      number: `No. ${DR_ESLAM_CONTACT.syndicateMembership}`,
    },
    {
      label: t("licenses.l3"),
      number: `No. ${DR_ESLAM_CONTACT.consultantRegNo}`,
    },
    {
      label: t("licenses.l4"),
      number: `Trainer #${DR_ESLAM_CONTACT.fellowshipTrainerNo}`,
    },
    { label: t("licenses.l5"), number: "VALID & ACTIVE" },
    {
      label: t("licenses.l6"),
      number: `ID: ${DR_ESLAM_CONTACT.dataflowId}`,
    },
  ];

  const copyCredential = (label: string, value: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value);
      toast.success(t("copiedToast", { label, value }));
    }
  };

  return (
    <section
      id="about"
      className="py-20 lg:py-32 bg-[#FAFAFA] dark:bg-[#090D16]"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left / Start Column (5 Cols): Editorial Intro, Studio Portrait & Personal Profile */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: CALM_EASE }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0F766E] dark:text-[#2DD4BF]">
                {t("kicker")}
              </p>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                {t("title")}
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {t("subtitle")}
              </p>
            </div>

            {/* Clean Architectural Portrait Frame */}
            <div className="max-w-[340px] overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-2.5 dark:border-slate-800 dark:bg-[#111827]">
              <div className="relative aspect-[5/6] w-full overflow-hidden rounded-xl bg-white">
                <Image
                  src="/images/dr-eslam-portrait.png"
                  alt={t("portraitCaption")}
                  fill
                  sizes="(max-width: 640px) 320px, 340px"
                  className="object-cover object-top"
                />
              </div>
              <p className="mt-2.5 px-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                {t("portraitCaption")}
              </p>
            </div>

            {/* Quiet Personal & Membership Ledger */}
            <div className="border-t border-slate-200/80 pt-6 dark:border-slate-800/80 space-y-3 text-xs sm:text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="font-semibold text-[#0F172A] dark:text-slate-200">
                  {t("personalTitle")}
                </span>
                <span
                  dir="ltr"
                  className="font-mono text-xs text-slate-500 dark:text-slate-400"
                >
                  {DR_ESLAM_CONTACT.dob}
                </span>
              </div>
              <p className="text-slate-600 dark:text-slate-400">
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {t("locationLabel")}{" "}
                </span>
                {t("locationValue")}
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                {t("languagesValue")}
              </p>
              <ul className="pt-1 space-y-1 text-xs text-slate-500 dark:text-slate-400">
                <li>• {t("membership1")}</li>
                <li>• {t("membership2")}</li>
              </ul>
            </div>
          </motion.div>

          {/* Right / End Column (7 Cols): Philosophy, Current Roles, Education & Licenses */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.08, ease: CALM_EASE }}
            className="lg:col-span-7 space-y-12"
          >
            {/* Clinical Philosophy */}
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {t("philosophyTitle")}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                {t("philosophySubtitle")}
              </p>
              <p className="mt-4 text-sm sm:text-base leading-[1.8] text-slate-600 dark:text-slate-300">
                {t("philosophyBody")}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {strengths.map((item, idx) => (
                  <span
                    key={idx}
                    className="rounded-lg border border-slate-200/90 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Current Leadership Appointments */}
            <div className="border-t border-slate-200/80 pt-10 dark:border-slate-800/80">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-lg sm:text-xl font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {t("positionsTitle")}
                </h3>
                <span className="text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                  {t("activeBadge")}
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {currentPositions.map((pos, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]"
                  >
                    <h4 className="text-sm font-semibold text-[#0F172A] dark:text-slate-100">
                      {pos.role}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {pos.place}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Academic Qualifications */}
            <div className="border-t border-slate-200/80 pt-10 dark:border-slate-800/80">
              <h3 className="text-lg sm:text-xl font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {t("educationTitle")}
              </h3>
              <div className="mt-5 divide-y divide-slate-200/80 dark:divide-slate-800/80">
                {educationList.map((edu, idx) => (
                  <div
                    key={idx}
                    className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2"
                  >
                    <div>
                      <h4 className="text-sm sm:text-base font-semibold text-[#0F172A] dark:text-slate-100">
                        {edu.degree}
                      </h4>
                      <p className="mt-0.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="shrink-0 sm:text-end">
                      <span className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                        {edu.date}
                      </span>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {edu.honor}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Official Registrations Ledger (Hairline Table) */}
            <div className="border-t border-slate-200/80 pt-10 dark:border-slate-800/80">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg sm:text-xl font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {t("licensesTitle")}
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {t("licensesSubtitle")}
                </span>
              </div>

              <div className="mt-4 divide-y divide-slate-200/80 border-y border-slate-200/80 dark:divide-slate-800/80 dark:border-slate-800/80">
                {licensesList.map((lic, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => copyCredential(lic.label, lic.number)}
                    className="group flex w-full items-center justify-between gap-4 py-3 text-start transition-colors hover:bg-slate-100/60 dark:hover:bg-slate-800/30 px-2 -mx-2 rounded-lg cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      {lic.label}
                    </span>
                    <span
                      dir="ltr"
                      className="inline-flex shrink-0 items-center gap-2 font-mono text-xs font-semibold text-[#0F172A] dark:text-slate-100"
                    >
                      {lic.number}
                      <Copy className="size-3.5 text-slate-400 transition-colors group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF]" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
