"use client";

import React from "react";
import { useTranslations } from "next-intl";
import {
  CalendarCheck,
  FileDown,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  Send,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import {
  FacebookBrandIcon,
  YouTubeBrandIcon,
} from "@/shared/components/BrandIcons";
import { DR_ESLAM_CONTACT } from "@/data/dr-eslam-data";
import { BrandLogo } from "./BrandLogo";

export function FooterAndMobileBar() {
  const t = useTranslations("Footer");
  const tNav = useTranslations("Nav");
  const tMobile = useTranslations("MobileBar");
  const tHero = useTranslations("Hero");

  const whatsappMsg = encodeURIComponent(tHero("whatsappDefaultMsg"));

  const quickLinks = [
    { href: "#about", label: tNav("about") },
    { href: "#services", label: tNav("services") },
    { href: "#timeline", label: tNav("timeline") },
    { href: "#education-hub", label: tNav("education") },
    { href: "#reviews", label: tNav("reviews") },
    { href: "#booking", label: tNav("booking") },
    { href: "#faq", label: tNav("faq") },
  ];

  const creds = [
    t("cred1"),
    t("cred2"),
    t("cred3"),
    t("cred4"),
    t("cred5"),
  ];

  return (
    <>
      <footer className="bg-[#060F2E] text-white pt-16 pb-28 md:pb-14 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column (4 Cols) */}
            <div className="lg:col-span-4 space-y-4">
              <BrandLogo variant="light" size="md" />
              <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                {t("aboutText")}
              </p>

              {/* Social & Educational Outreach Links */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href="https://t.me/+VBWzAxcfs0JIMjE0"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ENT Fellowship Telegram"
                  className="flex size-10 items-center justify-center rounded-xl border border-white/15 bg-white/8 text-white transition-all hover:border-[#38BDF8] hover:bg-[#0284C7]"
                >
                  <Send className="size-4" />
                </a>
                <a
                  href="https://youtube.com/@eslamabdallah163"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube Surgical Channel"
                  className="flex size-10 items-center justify-center rounded-xl border border-white/15 bg-white/8 text-white transition-all hover:border-red-400 hover:bg-[#DC2626]"
                >
                  <YouTubeBrandIcon className="size-4" />
                </a>
                <a
                  href="https://facebook.com/share/1MZBRxNTiq"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Health Education Page"
                  className="flex size-10 items-center justify-center rounded-xl border border-white/15 bg-white/8 text-white transition-all hover:border-blue-400 hover:bg-[#2563EB]"
                >
                  <FacebookBrandIcon className="size-4" />
                </a>
                <a
                  href="/cv/Dr-Eslam-Karima-CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#F5B800]/40 bg-[#F5B800]/12 px-3.5 text-xs font-bold text-[#F5B800] transition-all hover:bg-[#F5B800] hover:text-[#0A164E]"
                >
                  <FileDown className="size-3.5" />
                  <span>{t("downloadCv")}</span>
                </a>
              </div>
            </div>

            {/* Quick Links (2 Cols) */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#F5B800]">
                {t("quickLinksTitle")}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#F5B800]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Official Credentials Summary (3 Cols) */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#F5B800]">
                {t("credentialsTitle")}
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-slate-300">
                {creds.map((cr, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <ShieldCheck className="mt-0.5 size-4 text-emerald-400 shrink-0" />
                    <span>{cr}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Emergency Info (3 Cols) */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#F5B800]">
                {t("contactTitle")}
              </h3>

              <div className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                <a
                  href={`tel:${DR_ESLAM_CONTACT.phoneRaw}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-[#F5B800]"
                >
                  <PhoneCall className="size-4 text-[#F5B800] shrink-0" />
                  <span dir="ltr" className="font-mono font-bold text-white">
                    {DR_ESLAM_CONTACT.phoneDisplay}
                  </span>
                </a>

                <a
                  href={`mailto:${DR_ESLAM_CONTACT.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-[#F5B800]"
                >
                  <Mail className="size-4 text-[#38BDF8] shrink-0" />
                  <span dir="ltr" className="truncate font-mono text-xs">
                    {DR_ESLAM_CONTACT.email}
                  </span>
                </a>

                <div className="flex items-center gap-2.5">
                  <MapPin className="size-4 text-[#F5B800] shrink-0" />
                  <span>{tHero("highlight3Title")}</span>
                </div>
              </div>

              <div className="mt-3 rounded-2xl border border-amber-400/25 bg-amber-400/10 p-3 text-[11px] leading-relaxed text-amber-100">
                <div className="flex items-start gap-2">
                  <ShieldAlert className="mt-0.5 size-4 text-[#F5B800] shrink-0" />
                  <span>{t("emergencyNote")}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-slate-400">
            <p>{t("rights")}</p>
          </div>
        </div>
      </footer>

      {/* Thumb-Friendly Sticky Mobile Bottom Booking Bar (< 768px) */}
      <div className="fixed bottom-0 inset-x-0 z-40 border-t border-slate-200/90 bg-white/95 px-3 pt-2.5 pb-[calc(0.65rem+env(safe-area-inset-bottom))] shadow-[0_-10px_30px_rgba(10,22,78,0.12)] backdrop-blur-xl md:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2">
          <a
            href="#booking"
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-2xl bg-[#0A164E] px-4 text-sm font-black text-[#F5B800] shadow-md active:scale-95"
          >
            <CalendarCheck className="size-4" />
            <span>{tMobile("bookNow")}</span>
          </a>

          <a
            href={`https://wa.me/${DR_ESLAM_CONTACT.whatsappNumber}?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-2xl bg-[#16A34A] px-4 text-sm font-bold text-white shadow-md active:scale-95"
          >
            <MessageCircle className="size-4" />
            <span>{tMobile("whatsapp")}</span>
          </a>

          <a
            href={`tel:${DR_ESLAM_CONTACT.phoneRaw}`}
            aria-label={tMobile("callAria")}
            className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-[#0A164E] active:scale-95"
          >
            <PhoneCall className="size-4 text-[#1D4ED8]" />
          </a>
        </div>
      </div>
    </>
  );
}
