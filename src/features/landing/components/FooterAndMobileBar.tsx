"use client";

import React from "react";
import { useTranslations } from "next-intl";
import {
  ArrowUpRight,
  Calendar,
  MessageCircle,
  PhoneCall,
  Send,
} from "lucide-react";
import { DR_ESLAM_CONTACT } from "@/data/dr-eslam-data";
import {
  FacebookBrandIcon,
  YouTubeBrandIcon,
} from "@/shared/components/BrandIcons";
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
      <footer className="border-t border-slate-200/90 bg-white pt-16 pb-28 md:pb-16 dark:border-slate-800/90 dark:bg-[#070B12]">
        <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-8 lg:px-12">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand & Summary (4 Cols) */}
            <div className="lg:col-span-4 space-y-4">
              <BrandLogo size="md" showTagline />
              <p className="text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                {t("aboutText")}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                <a
                  href="https://t.me/+VBWzAxcfs0JIMjE0"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram Fellowship Channel"
                  className="flex size-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-[#0F766E] hover:text-[#0F766E] dark:border-slate-800 dark:text-slate-400 dark:hover:border-[#2DD4BF] dark:hover:text-[#2DD4BF]"
                >
                  <Send className="size-4" />
                </a>
                <a
                  href="https://youtube.com/@eslamabdallah163"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube Surgical Demonstrations"
                  className="flex size-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-[#0F766E] hover:text-[#0F766E] dark:border-slate-800 dark:text-slate-400 dark:hover:border-[#2DD4BF] dark:hover:text-[#2DD4BF]"
                >
                  <YouTubeBrandIcon className="size-4" />
                </a>
                <a
                  href="https://facebook.com/share/1MZBRxNTiq"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Health Education"
                  className="flex size-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-[#0F766E] hover:text-[#0F766E] dark:border-slate-800 dark:text-slate-400 dark:hover:border-[#2DD4BF] dark:hover:text-[#2DD4BF]"
                >
                  <FacebookBrandIcon className="size-4" />
                </a>
              </div>

              <div className="pt-1">
                <a
                  href="/cv/Dr-Eslam-Karima-CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] underline-offset-4 hover:text-[#0F766E] hover:underline dark:text-slate-200 dark:hover:text-[#2DD4BF]"
                >
                  <span>{t("downloadCv")}</span>
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>

            {/* Navigation (2 Cols) */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F172A] dark:text-slate-200">
                {t("quickLinksTitle")}
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#0F172A] dark:hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Verified Accreditations (3 Cols) */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F172A] dark:text-slate-200">
                {t("credentialsTitle")}
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-slate-500 dark:text-slate-400">
                {creds.map((cr, idx) => (
                  <li key={idx}>{cr}</li>
                ))}
              </ul>
            </div>

            {/* Direct Contact & Emergency Note (3 Cols) */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F172A] dark:text-slate-200">
                {t("contactTitle")}
              </h3>
              <div className="space-y-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                <p>
                  <a
                    href={`tel:${DR_ESLAM_CONTACT.phoneRaw}`}
                    dir="ltr"
                    className="font-mono font-semibold text-[#0F172A] hover:text-[#0F766E] dark:text-slate-100 dark:hover:text-[#2DD4BF]"
                  >
                    {DR_ESLAM_CONTACT.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${DR_ESLAM_CONTACT.email}`}
                    dir="ltr"
                    className="font-mono text-xs hover:text-[#0F172A] dark:hover:text-white"
                  >
                    {DR_ESLAM_CONTACT.email}
                  </a>
                </p>
                <p>{tHero("highlight3Title")}</p>
              </div>

              <p className="pt-2 text-[11px] leading-relaxed text-slate-400 dark:text-slate-500">
                {t("emergencyNote")}
              </p>
            </div>
          </div>

          <div className="mt-14 border-t border-slate-200/80 pt-6 text-xs text-slate-400 dark:border-slate-800/80 dark:text-slate-500">
            <p>{t("rights")}</p>
          </div>
        </div>
      </footer>

      {/* Refined Theme-Aware Mobile Sticky Booking Bar (< 768px) */}
      <div className="fixed bottom-0 inset-x-0 z-40 border-t border-slate-200/90 bg-[#FAFAFA]/95 px-4 pt-2.5 pb-[calc(0.65rem+env(safe-area-inset-bottom))] backdrop-blur-md dark:border-slate-800/90 dark:bg-[#090D16]/95 md:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2">
          <a
            href="#booking"
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-4 text-xs font-semibold text-white dark:bg-[#F8FAFC] dark:text-[#090D16]"
          >
            <Calendar className="size-3.5" />
            <span>{tMobile("bookNow")}</span>
          </a>

          <a
            href={`https://wa.me/${DR_ESLAM_CONTACT.whatsappNumber}?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-[#0F172A] dark:border-slate-700 dark:bg-[#111827] dark:text-slate-100"
          >
            <MessageCircle className="size-3.5 text-[#0F766E] dark:text-[#2DD4BF]" />
            <span>{tMobile("whatsapp")}</span>
          </a>

          <a
            href={`tel:${DR_ESLAM_CONTACT.phoneRaw}`}
            aria-label={tMobile("callAria")}
            className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-200"
          >
            <PhoneCall className="size-4" />
          </a>
        </div>
      </div>
    </>
  );
}
