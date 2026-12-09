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
      className="py-20 lg:py-28 bg-[#F5F4EE] dark:bg-[#050B2E]"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Top Section Heading (Spans Full Width for Clear Mobile & Desktop Hierarchy) */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0B3BDB] dark:text-[#D8BD4E]">
            {t("kicker")}
          </p>
          <h2 className="font-display mt-2.5 text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#081554] dark:text-[#F5F4EE]">
            {t("title")}
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#565D7D] dark:text-[#A7ABB5]">
            {t("subtitle")}
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Philosophy, Positions, Education & Licenses (order-1 on mobile & lg:col-span-7 lg:order-2 on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, ease: CALM_EASE }}
            className="order-1 lg:order-2 lg:col-span-7 space-y-12"
          >
            {/* Clinical Philosophy */}
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#081554] dark:text-[#F5F4EE]">
                {t("philosophyTitle")}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#0B3BDB] dark:text-[#D8BD4E]">
                {t("philosophySubtitle")}
              </p>
              <p className="mt-4 text-sm sm:text-base leading-[1.85] text-[#565D7D] dark:text-[#A7ABB5]">
                {t("philosophyBody")}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {strengths.map((item, idx) => (
                  <span
                    key={idx}
                    className="rounded-xl border border-[#081554]/14 bg-[#E3E6F1] px-3 py-1.5 text-xs font-medium text-[#081554] dark:border-[#F5F4EE]/15 dark:bg-[#0B1346] dark:text-[#F5F4EE]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Current Leadership Appointments */}
            <div className="border-t border-[#081554]/15 pt-10 dark:border-[#F5F4EE]/15">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#081554] dark:text-[#F5F4EE]">
                  {t("positionsTitle")}
                </h3>
                <span className="rounded-full bg-[#D8BD4E] px-2.5 py-0.5 text-[11px] font-semibold text-[#081554]">
                  {t("activeBadge")}
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {currentPositions.map((pos, idx) => (
                  <div
                    key={idx}
                    className="rounded-3xl border border-[#081554]/14 bg-[#E3E6F1]/65 p-5 dark:border-[#F5F4EE]/14 dark:bg-[#0B1346]"
                  >
                    <h4 className="text-sm sm:text-base font-semibold text-[#081554] dark:text-[#F5F4EE]">
                      {pos.role}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#565D7D] dark:text-[#A7ABB5]">
                      {pos.place}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Academic Qualifications */}
            <div className="border-t border-[#081554]/15 pt-10 dark:border-[#F5F4EE]/15">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#081554] dark:text-[#F5F4EE]">
                {t("educationTitle")}
              </h3>
              <div className="mt-5 divide-y divide-[#081554]/15 dark:divide-[#F5F4EE]/15">
                {educationList.map((edu, idx) => (
                  <div
                    key={idx}
                    className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2"
                  >
                    <div>
                      <h4 className="text-sm sm:text-base font-semibold text-[#081554] dark:text-[#F5F4EE]">
                        {edu.degree}
                      </h4>
                      <p className="mt-0.5 text-xs sm:text-sm text-[#565D7D] dark:text-[#A7ABB5]">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="shrink-0 sm:text-end">
                      <span className="text-xs font-semibold text-[#0B3BDB] dark:text-[#D8BD4E]">
                        {edu.date}
                      </span>
                      <p className="text-xs text-[#565D7D] dark:text-[#A7ABB5]">
                        {edu.honor}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Official Registrations Ledger */}
            <div className="border-t border-[#081554]/15 pt-10 dark:border-[#F5F4EE]/15">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#081554] dark:text-[#F5F4EE]">
                  {t("licensesTitle")}
                </h3>
                <span className="text-xs text-[#565D7D] dark:text-[#A7ABB5]">
                  {t("licensesSubtitle")}
                </span>
              </div>

              <div className="mt-4 divide-y divide-[#081554]/15 border-y border-[#081554]/15 dark:divide-[#F5F4EE]/15 dark:border-[#F5F4EE]/15">
                {licensesList.map((lic, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => copyCredential(lic.label, lic.number)}
                    className="group flex w-full items-center justify-between gap-4 py-3.5 text-start transition-colors hover:bg-[#E3E6F1]/70 dark:hover:bg-[#0B1346]/70 px-2 -mx-2 rounded-xl cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-medium text-[#081554] dark:text-[#F5F4EE]">
                      {lic.label}
                    </span>
                    <span
                      dir="ltr"
                      className="inline-flex shrink-0 items-center gap-2 font-mono text-xs font-semibold text-[#081554] dark:text-[#D8BD4E]"
                    >
                      {lic.number}
                      <Copy className="size-3.5 text-[#565D7D] transition-colors group-hover:text-[#0B3BDB] dark:text-[#A7ABB5] dark:group-hover:text-[#D8BD4E]" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Studio Portrait & Personal Profile (order-2 on mobile & lg:col-span-5 lg:order-1 on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: 0.06, ease: CALM_EASE }}
            className="order-2 lg:order-1 lg:col-span-5 space-y-8"
          >
            <div className="mx-auto lg:mx-0 max-w-[340px] overflow-hidden rounded-[28px] border border-[#081554]/15 bg-[#E3E6F1] p-2.5 dark:border-[#F5F4EE]/15 dark:bg-[#0B1346]">
              <div className="relative aspect-[5/6] w-full overflow-hidden rounded-[22px] bg-white">
                <Image
                  src="/images/dr-eslam-portrait.png"
                  alt={t("portraitCaption")}
                  fill
                  sizes="(max-width: 640px) 320px, 340px"
                  className="object-cover object-top"
                />
              </div>
              <p className="mt-2.5 px-1 text-xs font-medium text-[#565D7D] dark:text-[#A7ABB5]">
                {t("portraitCaption")}
              </p>
            </div>

            <div className="rounded-3xl border border-[#081554]/14 bg-[#E3E6F1] p-6 dark:border-[#F5F4EE]/15 dark:bg-[#0B1346] space-y-3 text-xs sm:text-sm">
              <div className="flex items-center justify-between gap-4 border-b border-[#081554]/15 pb-3 dark:border-[#F5F4EE]/15">
                <span className="font-semibold text-[#081554] dark:text-[#F5F4EE]">
                  {t("personalTitle")}
                </span>
                <span
                  dir="ltr"
                  className="font-mono text-xs text-[#565D7D] dark:text-[#A7ABB5]"
                >
                  {DR_ESLAM_CONTACT.dob}
                </span>
              </div>
              <p className="text-[#565D7D] dark:text-[#A7ABB5]">
                <span className="font-semibold text-[#081554] dark:text-[#F5F4EE]">
                  {t("locationLabel")}{" "}
                </span>
                {t("locationValue")}
              </p>
              <p className="text-[#565D7D] dark:text-[#A7ABB5]">
                {t("languagesValue")}
              </p>
              <ul className="pt-1 space-y-1 text-xs text-[#565D7D] dark:text-[#A7ABB5]">
                <li>• {t("membership1")}</li>
                <li>• {t("membership2")}</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
