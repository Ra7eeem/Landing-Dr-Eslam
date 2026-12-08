"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  Award,
  BriefcaseMedical,
  Building2,
  Check,
  Copy,
  FileBadge2,
  GraduationCap,
  HeartHandshake,
  Languages,
  MapPin,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { toast } from "sonner";
import { DR_ESLAM_CONTACT } from "@/data/dr-eslam-data";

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
    <section id="about" className="py-14 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1D4ED8]/20 bg-blue-50 px-4 py-1 text-xs sm:text-sm font-bold text-[#1D4ED8]">
            <UserCheck className="size-4" />
            <span>{t("kicker")}</span>
          </span>
          <h2 className="mt-3 text-2xl sm:text-4xl font-black tracking-tight text-[#0A164E]">
            {t("title")}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
            {t("subtitle")}
          </p>
        </motion.div>

        <div className="mt-10 sm:mt-14 grid gap-6 lg:grid-cols-12">
          {/* Column 1 (7 Cols): Medical Philosophy, Current Positions & Personal Profile */}
          <div className="lg:col-span-7 space-y-6">
            {/* Medical Philosophy & 7 Key Strengths */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0A164E] to-[#1D4ED8] text-white">
                  <HeartHandshake className="size-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#0A164E]">
                    {t("philosophyTitle")}
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-[#1D4ED8]">
                    {t("philosophySubtitle")}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
                {t("philosophyBody")}
              </p>

              <div className="mt-5 pt-5 border-t border-slate-100">
                <p className="mb-3 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  {t("strengthsHeading")}
                </p>
                <div className="flex flex-wrap gap-2">
                  {strengths.map((item, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200/70 bg-blue-50/50 px-3 py-1.5 text-xs font-bold text-[#0A164E]"
                    >
                      <Check className="size-3.5 text-[#1D4ED8] shrink-0" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* 4 Current Positions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#0A164E] text-[#F5B800]">
                    <BriefcaseMedical className="size-5" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#0A164E]">
                      {t("positionsTitle")}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {t("positionsSubtitle")}
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {t("activeBadge")}
                </span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {currentPositions.map((pos, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition-all duration-200 hover:border-[#1D4ED8]/35 hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex items-start gap-2.5">
                      <Building2 className="mt-0.5 size-4 text-[#1D4ED8] shrink-0" />
                      <div>
                        <h4 className="text-sm font-extrabold text-[#0A164E]">
                          {pos.role}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {pos.place}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Personal Information, Languages & Scientific Memberships */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="rounded-3xl border border-slate-200/80 bg-gradient-to-r from-[#0A164E] to-[#13297A] p-6 text-white shadow-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/12">
                <h3 className="text-sm sm:text-base font-extrabold text-[#F5B800]">
                  {t("personalTitle")}
                </h3>
                <span
                  className="rounded-lg bg-white/10 px-2.5 py-0.5 text-xs font-mono font-semibold text-slate-200"
                  dir="ltr"
                >
                  DOB: {DR_ESLAM_CONTACT.dob}
                </span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 text-xs sm:text-sm">
                <div className="flex items-center gap-2.5 text-slate-200">
                  <MapPin className="size-4 text-[#F5B800] shrink-0" />
                  <span>
                    <strong className="text-white">{t("locationLabel")} </strong>
                    {t("locationValue")}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-200">
                  <Languages className="size-4 text-[#38BDF8] shrink-0" />
                  <span>{t("languagesValue")}</span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                  <Sparkles className="size-3 text-[#F5B800]" />
                  {t("membership1")}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                  <Sparkles className="size-3 text-[#F5B800]" />
                  {t("membership2")}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Column 2 (5 Cols): Framed CV Studio Portrait + Education + Official Licenses Vault */}
          <div className="lg:col-span-5 space-y-6">
            {/* Offset Blue & Gold Studio Portrait Card (inspired by original clinic design) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="relative mx-auto max-w-[320px] sm:max-w-[350px] pt-2 pb-2"
            >
              <div
                aria-hidden="true"
                className="absolute top-0 -start-2.5 size-24 rounded-3xl bg-[#1D4ED8]"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-0 -end-2.5 size-28 rounded-3xl bg-[#F5B800]"
              />
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-2.5 shadow-lg">
                <div className="relative aspect-[5/6] w-full overflow-hidden rounded-2xl bg-white">
                  <Image
                    src="/images/dr-eslam-portrait.png"
                    alt={t("portraitCaption")}
                    fill
                    sizes="(max-width: 640px) 300px, 350px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A164E]/92 via-[#0A164E]/45 to-transparent pt-10 pb-3 px-3.5">
                    <p className="text-xs font-bold text-[#FDE08D] text-center">
                      {t("portraitCaption")}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Academic Degrees */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#F5B800]/20 text-[#9A6F04]">
                  <GraduationCap className="size-6" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0A164E]">
                    {t("educationTitle")}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {t("educationSubtitle")}
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-3.5">
                {educationList.map((edu, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-50 via-white to-amber-50/30 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#0A164E] px-2.5 py-0.5 text-[11px] font-bold text-[#F5B800]">
                        <Award className="size-3" />
                        {edu.date}
                      </span>
                      <span className="rounded-full bg-blue-50 border border-blue-200/70 px-2.5 py-0.5 text-[11px] font-bold text-[#1D4ED8]">
                        {edu.honor}
                      </span>
                    </div>
                    <h4 className="mt-2.5 text-sm sm:text-base font-extrabold text-[#0A164E] leading-snug">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-xs font-medium text-slate-600">
                      {edu.institution}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Official Licenses & Registrations Vault */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-blue-500/12 text-[#1D4ED8]">
                  <FileBadge2 className="size-6" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0A164E]">
                    {t("licensesTitle")}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {t("licensesSubtitle")}
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {licensesList.map((lic, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => copyCredential(lic.label, lic.number)}
                    className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-start transition-all hover:border-[#1D4ED8]/40 hover:bg-blue-50/40 cursor-pointer active:scale-[0.99]"
                  >
                    <span className="text-xs sm:text-sm font-bold text-slate-700 group-hover:text-[#0A164E]">
                      {lic.label}
                    </span>
                    <span
                      dir="ltr"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-2.5 py-1 font-mono text-xs font-extrabold text-[#0A164E] group-hover:border-[#1D4ED8]"
                    >
                      {lic.number}
                      <Copy className="size-3 text-slate-400 group-hover:text-[#1D4ED8]" />
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
