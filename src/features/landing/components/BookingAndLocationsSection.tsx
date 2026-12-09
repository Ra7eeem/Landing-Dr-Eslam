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
      className="border-t border-[#081554]/14 bg-[#E3E6F1]/55 py-20 lg:py-28 dark:border-[#F5F4EE]/14 dark:bg-[#0B1346]/65"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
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

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Logical Mobile Order: Booking Form FIRST (order-1 lg:order-2), Locations & Map SECOND (order-2 lg:order-1) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, ease: CALM_EASE }}
            className="order-1 lg:order-2 lg:col-span-7"
          >
            <div className="rounded-[28px] border border-[#081554]/15 bg-[#F5F4EE] p-6 sm:p-10 dark:border-[#F5F4EE]/15 dark:bg-[#050B2E]">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#081554] dark:text-[#F5F4EE]">
                  {t("form.title")}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#565D7D] dark:text-[#A7ABB5]">
                  {t("form.subtitle")}
                </p>
              </div>

              <form onSubmit={handleBookingSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs sm:text-sm font-semibold text-[#081554] dark:text-[#F5F4EE]">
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
                    <label className="mb-1.5 block text-xs sm:text-sm font-semibold text-[#081554] dark:text-[#F5F4EE]">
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
                  <label className="mb-1.5 block text-xs sm:text-sm font-semibold text-[#081554] dark:text-[#F5F4EE]">
                    {t("form.serviceLabel")}
                  </label>
                  <select
                    value={effectiveService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="h-[52px] w-full rounded-xl border-[1.5px] border-[#081554] bg-white px-4 text-[15px] text-[#081554] outline-none transition-colors focus:border-[#0B3BDB] dark:border-[#F5F4EE]/25 dark:bg-[#0B1346] dark:text-[#F5F4EE] dark:focus:border-[#D8BD4E]"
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
                  <label className="mb-1.5 block text-xs sm:text-sm font-semibold text-[#081554] dark:text-[#F5F4EE]">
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
                            "h-11 rounded-full border px-4 text-xs font-semibold transition-colors cursor-pointer",
                            active
                              ? "border-[#081554] bg-[#081554] text-[#F5F4EE] dark:border-[#D8BD4E] dark:bg-[#D8BD4E] dark:text-[#081554]"
                              : "border-[#081554]/20 bg-white text-[#565D7D] hover:border-[#081554] dark:border-[#F5F4EE]/20 dark:bg-[#0B1346] dark:text-[#A7ABB5] dark:hover:border-[#D8BD4E]"
                          )}
                        >
                          {vt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm font-semibold text-[#081554] dark:text-[#F5F4EE]">
                    {t("form.preferredDayLabel")}
                  </label>
                  <Input
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    placeholder={t("form.preferredDayPlaceholder")}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm font-semibold text-[#081554] dark:text-[#F5F4EE]">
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
                    className="inline-flex h-13 flex-1 items-center justify-center gap-2 rounded-full bg-[#081554] px-8 text-sm sm:text-base font-semibold text-[#F5F4EE] transition-opacity duration-200 hover:opacity-90 dark:bg-[#D8BD4E] dark:text-[#081554] cursor-pointer"
                  >
                    <MessageCircle className="size-4" />
                    <span>{t("form.submitBtn")}</span>
                  </button>

                  <a
                    href={`tel:${DR_ESLAM_CONTACT.phoneRaw}`}
                    className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-[#081554]/25 bg-white px-6 text-sm font-semibold text-[#081554] transition-colors hover:border-[#0B3BDB] dark:border-[#F5F4EE]/20 dark:bg-[#0B1346] dark:text-[#F5F4EE] dark:hover:border-[#D8BD4E]"
                  >
                    <PhoneCall className="size-4 text-[#0B3BDB] dark:text-[#D8BD4E]" />
                    <span>{t("form.callInsteadBtn")}</span>
                  </a>
                </div>
              </form>
            </div>
          </motion.div>

          {/* Practice Locations, Map & Direct Contact (order-2 lg:order-1) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: CALM_EASE }}
            className="order-2 lg:order-1 lg:col-span-5 space-y-6"
          >
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#565D7D] dark:text-[#A7ABB5]">
              {t("locationsHeading")}
            </h3>

            <div className="divide-y divide-[#081554]/15 border-y border-[#081554]/15 dark:divide-[#F5F4EE]/15 dark:border-[#F5F4EE]/15">
              {LOCATION_DATA.map((loc, idx) => {
                const active = idx === activeLocationIdx;
                return (
                  <button
                    key={loc.key}
                    type="button"
                    onClick={() => setActiveLocationIdx(idx)}
                    className={cn(
                      "w-full py-5 text-start transition-opacity cursor-pointer",
                      active ? "opacity-100" : "opacity-60 hover:opacity-95"
                    )}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="text-sm sm:text-base font-semibold text-[#081554] dark:text-[#F5F4EE]">
                        {t(`locations.${loc.key}.name`)}
                      </h4>
                      <span
                        className={cn(
                          "shrink-0 text-xs font-semibold",
                          active
                            ? "text-[#0B3BDB] dark:text-[#D8BD4E]"
                            : "text-[#565D7D] dark:text-[#A7ABB5]"
                        )}
                      >
                        {t(`locations.${loc.key}.badge`)}
                      </span>
                    </div>

                    <p className="mt-1 text-xs font-medium text-[#565D7D] dark:text-[#A7ABB5]">
                      {t(`locations.${loc.key}.role`)}
                    </p>

                    {active && (
                      <div className="mt-3 space-y-1.5 text-xs text-[#565D7D] dark:text-[#A7ABB5]">
                        <div className="flex items-start gap-2">
                          <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#0B3BDB] dark:text-[#D8BD4E]" />
                          <span>{t(`locations.${loc.key}.address`)}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <Clock className="mt-0.5 size-3.5 shrink-0 text-[#565D7D] dark:text-[#A7ABB5]" />
                          <span>{t(`locations.${loc.key}.schedule`)}</span>
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#081554]/15 bg-[#F5F4EE] dark:border-[#F5F4EE]/15 dark:bg-[#050B2E]">
              <div className="relative h-52 w-full bg-[#E3E6F1] dark:bg-[#0B1346]">
                <iframe
                  key={activeLoc.mapQuery}
                  title={t(`locations.${activeLoc.key}.name`)}
                  src={`https://www.google.com/maps?q=${activeLoc.mapQuery}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 dark:opacity-85 dark:contrast-95"
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-4 py-3 border-t border-[#081554]/15 dark:border-[#F5F4EE]/15">
                <span className="truncate text-xs font-medium text-[#081554] dark:text-[#F5F4EE]">
                  {t(`locations.${activeLoc.key}.name`)}
                </span>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${activeLoc.mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#0B3BDB] hover:underline dark:text-[#D8BD4E]"
                >
                  <span>{t("openInMaps")}</span>
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>

            <div className="space-y-3 pt-2 text-xs sm:text-sm">
              <a
                href={`tel:${DR_ESLAM_CONTACT.phoneRaw}`}
                className="flex items-center justify-between gap-4 border-b border-[#081554]/15 pb-3 text-[#565D7D] transition-colors hover:text-[#081554] dark:border-[#F5F4EE]/15 dark:text-[#A7ABB5] dark:hover:text-[#F5F4EE]"
              >
                <span className="inline-flex items-center gap-2">
                  <PhoneCall className="size-4 text-[#0B3BDB] dark:text-[#D8BD4E]" />
                  {t("directPhoneLabel")}
                </span>
                <span
                  dir="ltr"
                  className="font-mono font-semibold text-[#081554] dark:text-[#F5F4EE]"
                >
                  {DR_ESLAM_CONTACT.phoneDisplay}
                </span>
              </a>

              <a
                href={`mailto:${DR_ESLAM_CONTACT.email}`}
                className="flex items-center justify-between gap-4 text-[#565D7D] transition-colors hover:text-[#081554] dark:text-[#A7ABB5] dark:hover:text-[#F5F4EE]"
              >
                <span className="inline-flex items-center gap-2 shrink-0">
                  <Mail className="size-4 text-[#0B3BDB] dark:text-[#D8BD4E]" />
                  {t("directEmailLabel")}
                </span>
                <span
                  dir="ltr"
                  className="truncate font-mono text-xs text-[#081554] dark:text-[#F5F4EE]"
                >
                  {DR_ESLAM_CONTACT.email}
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
