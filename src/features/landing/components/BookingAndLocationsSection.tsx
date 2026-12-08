"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
} from "lucide-react";
import { toast } from "sonner";
import { DR_ESLAM_CONTACT } from "@/data/dr-eslam-data";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { useLandingContext } from "../context/BookingAndTransitionContext";
import { cn } from "@/shared/lib/utils";

const LOCATION_DATA = [
  { key: "loc1" as const, mapQuery: "Kafr+El-Sheikh+Egypt" },
  { key: "loc2" as const, mapQuery: "Kafr+El+Sheikh+General+Hospital" },
  { key: "loc3" as const, mapQuery: "Al+Obour+Hospital+Kafr+El+Sheikh" },
];

const CALM_EASE = [0.22, 1, 0.36, 1] as const;

export function BookingAndLocationsSection() {
  const t = useTranslations("Booking");
  const { selectedService, setSelectedService } = useLandingContext();

  const [activeLocationIdx, setActiveLocationIdx] = useState(0);
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [visitType, setVisitType] = useState("new");
  const [preferredTime, setPreferredTime] = useState("");
  const [notes, setNotes] = useState("");

  const defaultServiceOptions = [
    t("form.serviceGeneral"),
    t("form.serviceSinus"),
    t("form.serviceEar"),
    t("form.serviceSleep"),
    t("form.serviceHeadNeck"),
    t("form.serviceEndoscopy"),
  ];

  const effectiveService = selectedService || defaultServiceOptions[0];
  const activeLoc = LOCATION_DATA[activeLocationIdx];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || patientPhone.trim().length < 7) {
      toast.error(t("form.validationError"));
      return;
    }

    const visitLabel =
      visitType === "surgery"
        ? t("form.visitSurgery")
        : visitType === "followup"
        ? t("form.visitFollowup")
        : t("form.visitNew");

    const lines = [
      `*${t("form.whatsappTemplateTitle")}*`,
      `• ${t("form.whatsappName")}: ${patientName.trim()}`,
      `• ${t("form.whatsappPhone")}: ${patientPhone.trim()}`,
      `• ${t("form.whatsappService")}: ${effectiveService}`,
      `• ${t("form.whatsappVisitType")}: ${visitLabel}`,
    ];

    if (preferredTime.trim()) {
      lines.push(`• ${t("form.whatsappPreferred")}: ${preferredTime.trim()}`);
    }
    if (notes.trim()) {
      lines.push(`• ${t("form.whatsappNotes")}: ${notes.trim()}`);
    }

    const encoded = encodeURIComponent(lines.join("\n"));
    toast.success(t("form.successToast"));
    window.open(
      `https://wa.me/${DR_ESLAM_CONTACT.whatsappNumber}?text=${encoded}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="booking"
      className="border-t border-slate-200/80 bg-white py-20 lg:py-32 dark:border-slate-800/80 dark:bg-[#0C121E]"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-8 lg:px-12">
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

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Practice Locations, Map & Direct Contact (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, ease: CALM_EASE }}
            className="lg:col-span-5 space-y-6"
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t("locationsHeading")}
            </h3>

            {/* Hairline Location Selector List */}
            <div className="divide-y divide-slate-200/80 border-y border-slate-200/80 dark:divide-slate-800/80 dark:border-slate-800/80">
              {LOCATION_DATA.map((loc, idx) => {
                const active = idx === activeLocationIdx;
                return (
                  <button
                    key={loc.key}
                    type="button"
                    onClick={() => setActiveLocationIdx(idx)}
                    className={cn(
                      "w-full py-5 text-start transition-colors cursor-pointer",
                      active ? "opacity-100" : "opacity-65 hover:opacity-95"
                    )}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="text-sm sm:text-base font-semibold text-[#0F172A] dark:text-white">
                        {t(`locations.${loc.key}.name`)}
                      </h4>
                      <span
                        className={cn(
                          "shrink-0 text-xs font-medium",
                          active
                            ? "text-[#0F766E] dark:text-[#2DD4BF]"
                            : "text-slate-400 dark:text-slate-500"
                        )}
                      >
                        {t(`locations.${loc.key}.badge`)}
                      </span>
                    </div>

                    <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                      {t(`locations.${loc.key}.role`)}
                    </p>

                    {active && (
                      <div className="mt-3 space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <div className="flex items-start gap-2">
                          <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#0F766E] dark:text-[#2DD4BF]" />
                          <span>{t(`locations.${loc.key}.address`)}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <Clock className="mt-0.5 size-3.5 shrink-0 text-slate-400" />
                          <span>{t(`locations.${loc.key}.schedule`)}</span>
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Clean Restrained Map Frame */}
            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-[#FAFAFA] dark:border-slate-800 dark:bg-[#111827]">
              <div className="relative h-52 w-full bg-slate-100 dark:bg-slate-900">
                <iframe
                  key={activeLoc.mapQuery}
                  title={t(`locations.${activeLoc.key}.name`)}
                  src={`https://www.google.com/maps?q=${activeLoc.mapQuery}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 dark:opacity-85 dark:contrast-95"
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-4 py-3 border-t border-slate-200/80 dark:border-slate-800/80">
                <span className="truncate text-xs font-medium text-slate-600 dark:text-slate-300">
                  {t(`locations.${activeLoc.key}.name`)}
                </span>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${activeLoc.mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline dark:text-[#2DD4BF]"
                >
                  <span>{t("openInMaps")}</span>
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>

            {/* Direct Contact Lines */}
            <div className="space-y-3 pt-2 text-xs sm:text-sm">
              <a
                href={`tel:${DR_ESLAM_CONTACT.phoneRaw}`}
                className="flex items-center justify-between gap-4 border-b border-slate-200/80 pb-3 text-slate-600 transition-colors hover:text-[#0F172A] dark:border-slate-800/80 dark:text-slate-300 dark:hover:text-white"
              >
                <span className="inline-flex items-center gap-2">
                  <PhoneCall className="size-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                  {t("directPhoneLabel")}
                </span>
                <span dir="ltr" className="font-mono font-semibold text-[#0F172A] dark:text-white">
                  {DR_ESLAM_CONTACT.phoneDisplay}
                </span>
              </a>

              <a
                href={`mailto:${DR_ESLAM_CONTACT.email}`}
                className="flex items-center justify-between gap-4 text-slate-600 transition-colors hover:text-[#0F172A] dark:text-slate-300 dark:hover:text-white"
              >
                <span className="inline-flex items-center gap-2 shrink-0">
                  <Mail className="size-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                  {t("directEmailLabel")}
                </span>
                <span dir="ltr" className="truncate font-mono text-xs text-[#0F172A] dark:text-white">
                  {DR_ESLAM_CONTACT.email}
                </span>
              </a>
            </div>
          </motion.div>

          {/* Calm Editorial Appointment Form (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.08, ease: CALM_EASE }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-slate-200/90 bg-[#FAFAFA] p-6 sm:p-10 dark:border-slate-800 dark:bg-[#111827]">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                  {t("form.title")}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {t("form.subtitle")}
                </p>
              </div>

              <form onSubmit={handleBookingSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
                      {t("form.nameLabel")}
                    </label>
                    <Input
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder={t("form.namePlaceholder")}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
                      {t("form.phoneLabel")}
                    </label>
                    <Input
                      required
                      type="tel"
                      dir="ltr"
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      placeholder={t("form.phonePlaceholder")}
                      className="text-start"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
                    {t("form.serviceLabel")}
                  </label>
                  <select
                    value={effectiveService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-[#0F172A] outline-none transition-colors focus:border-[#0F766E] dark:border-slate-800 dark:bg-[#0D1320] dark:text-[#F8FAFC] dark:focus:border-[#2DD4BF]"
                  >
                    {selectedService &&
                      !defaultServiceOptions.includes(selectedService) && (
                        <option value={selectedService}>
                          {selectedService}
                        </option>
                      )}
                    {defaultServiceOptions.map((opt, idx) => (
                      <option key={idx} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
                    {t("form.visitTypeLabel")}
                  </label>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {[
                      { id: "new", label: t("form.visitNew") },
                      { id: "surgery", label: t("form.visitSurgery") },
                      { id: "followup", label: t("form.visitFollowup") },
                    ].map((vt) => {
                      const active = visitType === vt.id;
                      return (
                        <button
                          key={vt.id}
                          type="button"
                          onClick={() => setVisitType(vt.id)}
                          className={cn(
                            "h-10 rounded-xl border px-3 text-xs font-medium transition-colors cursor-pointer",
                            active
                              ? "border-[#0F172A] bg-[#0F172A] text-white dark:border-[#F8FAFC] dark:bg-[#F8FAFC] dark:text-[#090D16]"
                              : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0D1320] dark:text-slate-300 dark:hover:border-slate-700"
                          )}
                        >
                          {vt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
                    {t("form.preferredDayLabel")}
                  </label>
                  <Input
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    placeholder={t("form.preferredDayPlaceholder")}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
                    {t("form.notesLabel")}
                  </label>
                  <Textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t("form.notesPlaceholder")}
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#0F766E] dark:bg-[#F8FAFC] dark:text-[#090D16] dark:hover:bg-[#2DD4BF] cursor-pointer"
                  >
                    <MessageCircle className="size-4" />
                    <span>{t("form.submitBtn")}</span>
                  </button>

                  <a
                    href={`tel:${DR_ESLAM_CONTACT.phoneRaw}`}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-[#0F172A] dark:border-slate-800 dark:bg-[#0D1320] dark:text-slate-200 dark:hover:border-slate-700"
                  >
                    <PhoneCall className="size-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                    <span>{t("form.callInsteadBtn")}</span>
                  </a>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
