"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  Building2,
  CalendarCheck,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  Stethoscope,
} from "lucide-react";
import { toast } from "sonner";
import { DR_ESLAM_CONTACT } from "@/data/dr-eslam-data";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { useLandingContext } from "../context/BookingAndTransitionContext";
import { cn } from "@/shared/lib/utils";

const LOCATION_DATA = [
  {
    key: "loc1" as const,
    isPrivate: true,
    mapQuery: "Kafr+El-Sheikh+Egypt",
  },
  {
    key: "loc2" as const,
    isPrivate: false,
    mapQuery: "Kafr+El+Sheikh+General+Hospital",
  },
  {
    key: "loc3" as const,
    isPrivate: false,
    mapQuery: "Al+Obour+Hospital+Kafr+El+Sheikh",
  },
];

export function BookingAndLocationsSection() {
  const t = useTranslations("Booking");
  const { selectedService } = useLandingContext();

  const [activeLocationIdx, setActiveLocationIdx] = useState(0);
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [serviceChoice, setServiceChoice] = useState("");
  const [visitType, setVisitType] = useState("new");
  const [preferredTime, setPreferredTime] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (selectedService) {
      setServiceChoice(selectedService);
    }
  }, [selectedService]);

  const defaultServiceOptions = [
    t("form.serviceGeneral"),
    t("form.serviceSinus"),
    t("form.serviceEar"),
    t("form.serviceSleep"),
    t("form.serviceHeadNeck"),
    t("form.serviceEndoscopy"),
  ];

  const effectiveService = serviceChoice || defaultServiceOptions[0];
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
      className="relative overflow-hidden bg-gradient-to-b from-slate-100/90 via-slate-50 to-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1D4ED8]/20 bg-blue-50 px-4 py-1 text-xs sm:text-sm font-bold text-[#1D4ED8]">
            <CalendarCheck className="size-4" />
            <span>{t("kicker")}</span>
          </span>
          <h2 className="mt-3 text-2xl sm:text-4xl font-black tracking-tight text-[#0A164E]">
            {t("title")}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            {t("subtitle")}
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Locations + Interactive Google Map + Direct Contact (6 Cols) */}
          <div className="lg:col-span-6 space-y-5">
            <h3 className="text-lg font-extrabold text-[#0A164E]">
              {t("locationsHeading")}
            </h3>

            <div className="space-y-3">
              {LOCATION_DATA.map((loc, idx) => {
                const isSelected = idx === activeLocationIdx;
                const LocIcon = loc.isPrivate ? Stethoscope : Building2;

                return (
                  <button
                    key={loc.key}
                    type="button"
                    onClick={() => setActiveLocationIdx(idx)}
                    className={cn(
                      "w-full rounded-3xl border p-5 text-start transition-all duration-200 cursor-pointer",
                      isSelected
                        ? "border-[#1D4ED8] bg-white shadow-lg shadow-[#1D4ED8]/10 ring-2 ring-[#1D4ED8]/15"
                        : "border-slate-200/90 bg-white/75 hover:border-[#1D4ED8]/40 hover:bg-white"
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={cn(
                            "flex size-10 shrink-0 items-center justify-center rounded-2xl",
                            isSelected
                              ? "bg-[#0A164E] text-[#F5B800]"
                              : "bg-slate-100 text-[#0A164E]"
                          )}
                        >
                          <LocIcon className="size-5" />
                        </div>
                        <h4 className="text-sm sm:text-base font-extrabold text-[#0A164E]">
                          {t(`locations.${loc.key}.name`)}
                        </h4>
                      </div>
                      <span
                        className={cn(
                          "rounded-full px-3 py-0.5 text-[11px] font-extrabold",
                          loc.isPrivate
                            ? "bg-[#F5B800]/20 text-[#8E6600]"
                            : "bg-blue-50 text-[#1D4ED8]"
                        )}
                      >
                        {t(`locations.${loc.key}.badge`)}
                      </span>
                    </div>

                    <p className="mt-2 text-xs font-bold text-[#1D4ED8]">
                      {t(`locations.${loc.key}.role`)}
                    </p>

                    <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                      <div className="flex items-start gap-2">
                        <MapPin className="mt-0.5 size-3.5 text-[#1D4ED8] shrink-0" />
                        <span>{t(`locations.${loc.key}.address`)}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Clock className="mt-0.5 size-3.5 text-[#F5B800] shrink-0" />
                        <span>{t(`locations.${loc.key}.schedule`)}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Interactive Google Map Card */}
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="relative h-56 sm:h-64 w-full bg-slate-100">
                <iframe
                  key={activeLoc.mapQuery}
                  title={t(`locations.${activeLoc.key}.name`)}
                  src={`https://www.google.com/maps?q=${activeLoc.mapQuery}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-5 py-3.5 bg-slate-50 border-t border-slate-100">
                <span className="truncate text-xs font-bold text-[#0A164E]">
                  {t(`locations.${activeLoc.key}.name`)}
                </span>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${activeLoc.mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 text-xs font-extrabold text-[#1D4ED8] hover:underline"
                >
                  <span>{t("openInMaps")}</span>
                  <ExternalLink className="size-3.5" />
                </a>
              </div>
            </div>

            {/* Direct Phone & Email Cards */}
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={`tel:${DR_ESLAM_CONTACT.phoneRaw}`}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:border-[#1D4ED8]/40 hover:shadow-sm"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#0A164E] text-[#F5B800]">
                  <PhoneCall className="size-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-slate-500">
                    {t("directPhoneLabel")}
                  </p>
                  <p
                    dir="ltr"
                    className="truncate text-sm font-black text-[#0A164E]"
                  >
                    {DR_ESLAM_CONTACT.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${DR_ESLAM_CONTACT.email}`}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:border-[#1D4ED8]/40 hover:shadow-sm"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1D4ED8]">
                  <Mail className="size-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-slate-500">
                    {t("directEmailLabel")}
                  </p>
                  <p
                    dir="ltr"
                    className="truncate text-xs sm:text-sm font-extrabold text-[#0A164E]"
                  >
                    {DR_ESLAM_CONTACT.email}
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Streamlined Appointment Booking Form (6 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xl shadow-[#0A164E]/[0.06]">
              <div className="flex items-center gap-3.5 pb-5 border-b border-slate-100">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#0A164E] text-[#F5B800]">
                  <CalendarCheck className="size-6" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-[#0A164E]">
                    {t("form.title")}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500">
                    {t("form.subtitle")}
                  </p>
                </div>
              </div>

              <form onSubmit={handleBookingSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm font-bold text-[#0A164E]">
                    {t("form.nameLabel")}
                  </label>
                  <Input
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder={t("form.namePlaceholder")}
                    className="focus:border-[#1D4ED8] focus:ring-[#1D4ED8]/15"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm font-bold text-[#0A164E]">
                    {t("form.phoneLabel")}
                  </label>
                  <Input
                    required
                    type="tel"
                    dir="ltr"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder={t("form.phonePlaceholder")}
                    className="text-start focus:border-[#1D4ED8] focus:ring-[#1D4ED8]/15"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm font-bold text-[#0A164E]">
                    {t("form.serviceLabel")}
                  </label>
                  <select
                    value={effectiveService}
                    onChange={(e) => setServiceChoice(e.target.value)}
                    className="h-12 w-full rounded-2xl border border-slate-200/90 bg-slate-50/70 px-4 text-sm sm:text-base font-semibold text-slate-900 outline-none transition-all focus:border-[#1D4ED8] focus:bg-white focus:ring-4 focus:ring-[#1D4ED8]/15"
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

                {/* Visit Type Pills */}
                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm font-bold text-[#0A164E]">
                    {t("form.visitTypeLabel")}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[
                      { id: "new", label: t("form.visitNew") },
                      { id: "surgery", label: t("form.visitSurgery") },
                      { id: "followup", label: t("form.visitFollowup") },
                    ].map((vt) => (
                      <button
                        key={vt.id}
                        type="button"
                        onClick={() => setVisitType(vt.id)}
                        className={cn(
                          "rounded-2xl border px-3 py-2.5 text-xs font-bold transition-all cursor-pointer",
                          visitType === vt.id
                            ? "border-[#1D4ED8] bg-[#0A164E] text-[#F5B800]"
                            : "border-slate-200 bg-slate-50/70 text-slate-700 hover:border-[#1D4ED8]/40"
                        )}
                      >
                        {vt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm font-bold text-[#0A164E]">
                    {t("form.preferredDayLabel")}
                  </label>
                  <Input
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    placeholder={t("form.preferredDayPlaceholder")}
                    className="focus:border-[#1D4ED8] focus:ring-[#1D4ED8]/15"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm font-bold text-[#0A164E]">
                    {t("form.notesLabel")}
                  </label>
                  <Textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t("form.notesPlaceholder")}
                    className="focus:border-[#1D4ED8] focus:ring-[#1D4ED8]/15"
                  />
                </div>

                <div className="pt-2 space-y-2.5">
                  <button
                    type="submit"
                    className="flex h-13 w-full items-center justify-center gap-2.5 rounded-2xl bg-[#16A34A] px-6 text-base font-black text-white shadow-lg shadow-emerald-600/25 transition-all hover:bg-[#15803D] hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                  >
                    <MessageCircle className="size-5" />
                    <span>{t("form.submitBtn")}</span>
                  </button>

                  <a
                    href={`tel:${DR_ESLAM_CONTACT.phoneRaw}`}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-[#0A164E] transition-colors hover:bg-slate-100"
                  >
                    <PhoneCall className="size-4 text-[#1D4ED8]" />
                    <span>{t("form.callInsteadBtn")}</span>
                    <span dir="ltr" className="font-mono text-xs text-slate-500">
                      ({DR_ESLAM_CONTACT.phoneDisplay})
                    </span>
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
