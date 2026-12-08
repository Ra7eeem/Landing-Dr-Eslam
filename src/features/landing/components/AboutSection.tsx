"use client";

import React from "react";
import { motion } from "framer-motion";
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
import {
  DR_ESLAM_CONTACT,
  EDUCATION_AND_LICENSES,
} from "@/data/dr-eslam-data";
import { useLanguage } from "../context/LanguageContext";

export function AboutSection() {
  const { lang, t } = useLanguage();

  const copyCredential = (label: string, value: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value);
      toast.success(
        lang === "ar"
          ? `تم نسخ ${label}: ${value}`
          : `Copied ${label}: ${value}`
      );
    }
  };

  return (
    <section id="about" className="py-14 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0D9488]/25 bg-teal-50 px-4 py-1 text-xs sm:text-sm font-bold text-[#0F766E]">
            <UserCheck className="size-4" />
            <span>
              {lang === "ar"
                ? "السيرة العلمية والقيادية الموثقة"
                : "Verified Biography & Academic Credentials"}
            </span>
          </span>
          <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#071932]">
            {lang === "ar"
              ? "عن د. إسلام عبد الله محمد كريمة"
              : "About Dr. Eslam Abdallah Mohammed Karima"}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
            {lang === "ar"
              ? "مسيرة تمتد لأكثر من 13 عاماً تجمع بين الدقة الجراحية بالمناظير والميكروسكوب، القيادة الطبية، رئاسة البحث الإكلينيكي، وتدريب أجيال من أطباء الزمالة المصرية."
              : "Over 13 years uniting high-precision endoscopic & microsurgical mastery, hospital department leadership, clinical research direction, and official fellowship training."}
          </p>
        </motion.div>

        {/* Main Grid: Philosophy + Current Positions (Col 1) & Education + Licenses (Col 2) */}
        <div className="mt-10 sm:mt-14 grid gap-6 lg:grid-cols-12">
          {/* Left 7 Cols: Medical Philosophy, Current Positions & Key Strengths */}
          <div className="lg:col-span-7 space-y-6">
            {/* Medical Philosophy Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#071932] to-[#0D9488] text-white">
                  <HeartHandshake className="size-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#071932]">
                    {lang === "ar"
                      ? "الرؤية الطبية وفلسفة رعاية المرضى"
                      : "Clinical Philosophy & Patient Care"}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-[#0D9488]">
                    {lang === "ar"
                      ? "تشخيص دقيق • تدخل جراحي لطيف • متابعة أمينة"
                      : "Evidence-Based Diagnosis • Minimally Invasive Surgery"}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
                {lang === "ar"
                  ? "يؤمن د. إسلام كريمة بأن نجاح العلاج يبدأ بالاستماع الواعي لشكوى المريض والتشخيص الدقيق بالمناظير الحديثة قبل اتخاذ أي قرار جراحي. وعند الحاجة للتدخل الجراحي، يتم الاعتماد على أحدث تقنيات المناظير الضوئية والميكروسكوب الجراحي وتقنية الكوبليشن (البلازما الباردة) لتحقيق أعلى نسب الشفاء بأقل ألم وأسرع فترة تعافٍ."
                  : "Dr. Eslam Karima believes exceptional ENT care starts with attentive listening and high-definition endoscopic diagnosis before recommending any surgical step. When surgery is indicated, minimally invasive endoscopic, microscopic, and low-temperature Coblation techniques ensure maximum precision, minimal discomfort, and rapid recovery."}
              </p>

              {/* 7 Key Strengths Pills */}
              <div className="mt-5 pt-5 border-t border-slate-100">
                <p className="mb-3 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  {lang === "ar"
                    ? "نقاط التميز الإكلينيكي والجراحي (Key Strengths)"
                    : "Core Clinical & Leadership Strengths"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {EDUCATION_AND_LICENSES.keyStrengths.map((item, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200/70 bg-teal-50/60 px-3 py-1.5 text-xs font-bold text-[#071932]"
                    >
                      <Check className="size-3.5 text-[#0D9488] shrink-0" />
                      {t(item)}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* 4 Current Leadership Positions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-[#071932] text-[#E5BE77]">
                    <BriefcaseMedical className="size-5" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#071932]">
                      {lang === "ar"
                        ? "المناصب القيادية والاستشارية الحالية"
                        : "Current Leadership & Consultant Positions"}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {lang === "ar"
                        ? "المهام الرسمية الحالية بوزارة الصحة والتأمين الصحي والزمالة"
                        : "Active Clinical, Academic & Research Appointments"}
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {lang === "ar" ? "حالياً" : "Active"}
                </span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {EDUCATION_AND_LICENSES.currentPositions.map((pos, idx) => (
                  <div
                    key={idx}
                    className="group rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition-all duration-200 hover:border-[#0D9488]/40 hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex items-start gap-2.5">
                      <Building2 className="mt-0.5 size-4 text-[#0D9488] shrink-0" />
                      <div>
                        <h4 className="text-sm font-extrabold text-[#071932]">
                          {t(pos.role)}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {t(pos.place)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Personal Profile Card (100% CV Personal Details) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="rounded-3xl border border-slate-200/80 bg-gradient-to-r from-[#071932] to-[#0E2D56] p-6 text-white shadow-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                <h3 className="text-sm sm:text-base font-extrabold text-[#F3D49B]">
                  {lang === "ar"
                    ? "البيانات الشخصية واللغات والعضويات العلمية"
                    : "Personal Information, Languages & Scientific Memberships"}
                </h3>
                <span className="text-xs font-medium text-slate-300" dir="ltr">
                  DOB: {DR_ESLAM_CONTACT.dob}
                </span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 text-xs sm:text-sm">
                <div className="flex items-center gap-2.5 text-slate-200">
                  <MapPin className="size-4 text-[#2DD4BF] shrink-0" />
                  <span>
                    <strong className="text-white">
                      {lang === "ar" ? "الإقامة: " : "Location: "}
                    </strong>
                    {t(DR_ESLAM_CONTACT.city)} (
                    {t(DR_ESLAM_CONTACT.nationality)} •{" "}
                    {t(DR_ESLAM_CONTACT.maritalStatus)})
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-200">
                  <Languages className="size-4 text-[#E5BE77] shrink-0" />
                  <span>{t(DR_ESLAM_CONTACT.languages)}</span>
                </div>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {EDUCATION_AND_LICENSES.memberships.map((mem, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white"
                  >
                    <Sparkles className="size-3 text-[#E5BE77]" />
                    {t(mem)}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right 5 Cols: Academic Degrees & Official Licenses Vault */}
          <div className="lg:col-span-5 space-y-6">
            {/* Academic Qualifications */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-amber-500/15 text-[#B48232]">
                  <GraduationCap className="size-6" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-[#071932]">
                    {lang === "ar"
                      ? "المؤهلات العلمية والأكاديمية"
                      : "Academic Education & Degrees"}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {lang === "ar"
                      ? "جامعة القاهرة والزمالة المصرية"
                      : "Cairo University & Egyptian Fellowship"}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {EDUCATION_AND_LICENSES.education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-50 via-white to-amber-50/30 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#071932] px-2.5 py-0.5 text-[11px] font-bold text-[#F3D49B]">
                        <Award className="size-3" />
                        {t(edu.date)}
                      </span>
                      <span className="rounded-full bg-teal-50 border border-teal-200/70 px-2.5 py-0.5 text-[11px] font-bold text-[#0F766E]">
                        {t(edu.honor)}
                      </span>
                    </div>
                    <h4 className="mt-2.5 text-sm sm:text-base font-extrabold text-[#071932] leading-snug">
                      {t(edu.degree)}
                    </h4>
                    <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600">
                      {t(edu.institution)}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Official Licenses & Registrations Vault (Interactive Copy) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-teal-500/12 text-[#0D9488]">
                  <FileBadge2 className="size-6" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-[#071932]">
                    {lang === "ar"
                      ? "التراخيص وأرقام القيد الرسمية"
                      : "Official Licenses & Registrations"}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {lang === "ar"
                      ? "اضغط على أي رقم لنسخه للتحقق الرسمي"
                      : "Tap any registration ID to copy"}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                {EDUCATION_AND_LICENSES.licenses.map((lic, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => copyCredential(t(lic.label), lic.number)}
                    className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 px-3.5 py-3 text-start transition-all hover:border-[#0D9488]/40 hover:bg-teal-50/40 cursor-pointer active:scale-[0.99]"
                  >
                    <span className="text-xs sm:text-sm font-bold text-slate-700 group-hover:text-[#071932]">
                      {t(lic.label)}
                    </span>
                    <span
                      dir="ltr"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white border border-slate-200/90 px-2.5 py-1 font-mono text-xs font-extrabold text-[#071932] shadow-2xs group-hover:border-[#0D9488]"
                    >
                      {lic.number}
                      <Copy className="size-3 text-slate-400 group-hover:text-[#0D9488]" />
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
