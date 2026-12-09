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
      <footer className="border-t border-[#081554]/14 bg-[#F5F4EE] pt-16 pb-28 md:pb-16 dark:border-[#F5F4EE]/14 dark:bg-[#050B2E]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand & Summary */}
            <div className="lg:col-span-4 space-y-4">
              <BrandLogo size="md" showTagline />
              <p className="text-xs sm:text-sm leading-relaxed text-[#565D7D] dark:text-[#A7ABB5]">
                {t("aboutText")}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                <a
                  href="https://t.me/+VBWzAxcfs0JIMjE0"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram Fellowship Channel"
                  className="flex size-9 items-center justify-center rounded-full border border-[#081554]/20 bg-white text-[#081554] transition-colors hover:border-[#0B3BDB] hover:text-[#0B3BDB] dark:border-[#F5F4EE]/20 dark:bg-[#0B1346] dark:text-[#F5F4EE] dark:hover:border-[#D8BD4E] dark:hover:text-[#D8BD4E]"
                >
                  <Send className="size-4" />
                </a>
                <a
                  href="https://youtube.com/@eslamabdallah163"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube Surgical Demonstrations"
                  className="flex size-9 items-center justify-center rounded-full border border-[#081554]/20 bg-white text-[#081554] transition-colors hover:border-[#0B3BDB] hover:text-[#0B3BDB] dark:border-[#F5F4EE]/20 dark:bg-[#0B1346] dark:text-[#F5F4EE] dark:hover:border-[#D8BD4E] dark:hover:text-[#D8BD4E]"
                >
                  <YouTubeBrandIcon className="size-4" />
                </a>
                <a
                  href="https://facebook.com/share/1MZBRxNTiq"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Health Education"
                  className="flex size-9 items-center justify-center rounded-full border border-[#081554]/20 bg-white text-[#081554] transition-colors hover:border-[#0B3BDB] hover:text-[#0B3BDB] dark:border-[#F5F4EE]/20 dark:bg-[#0B1346] dark:text-[#F5F4EE] dark:hover:border-[#D8BD4E] dark:hover:text-[#D8BD4E]"
                >
                  <FacebookBrandIcon className="size-4" />
                </a>
              </div>

              <div className="pt-1">
                <a
                  href="/cv/Dr-Eslam-Karima-CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#081554] underline decoration-[#D8BD4E] decoration-2 underline-offset-4 hover:text-[#0B3BDB] dark:text-[#F5F4EE] dark:hover:text-[#D8BD4E]"
                >
                  <span>{t("downloadCv")}</span>
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#081554] dark:text-[#F5F4EE]">
                {t("quickLinksTitle")}
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#565D7D] dark:text-[#A7ABB5]">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#081554] dark:hover:text-[#F5F4EE]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Verified Accreditations */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#081554] dark:text-[#F5F4EE]">
                {t("credentialsTitle")}
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#565D7D] dark:text-[#A7ABB5]">
                {creds.map((cr, idx) => (
                  <li key={idx}>{cr}</li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#081554] dark:text-[#F5F4EE]">
                {t("contactTitle")}
              </h3>
              <div className="space-y-2 text-xs sm:text-sm text-[#565D7D] dark:text-[#A7ABB5]">
                <p>
                  <a
                    href={`https://wa.me/${DR_ESLAM_CONTACT.whatsappNumber}?text=${whatsappMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="font-mono font-semibold text-[#081554] underline decoration-[#D8BD4E] decoration-2 underline-offset-4 hover:text-[#0B3BDB] dark:text-[#F5F4EE] dark:hover:text-[#D8BD4E]"
                  >
                    {DR_ESLAM_CONTACT.phoneDisplay} (WhatsApp)
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${DR_ESLAM_CONTACT.email}`}
                    dir="ltr"
                    className="font-mono text-xs hover:text-[#081554] dark:hover:text-[#F5F4EE]"
                  >
                    {DR_ESLAM_CONTACT.email}
                  </a>
                </p>
                <p>{tHero("highlight3Title")}</p>
              </div>

              <p className="pt-2 text-[11px] leading-relaxed text-[#565D7D]/85 dark:text-[#A7ABB5]/85">
                {t("emergencyNote")}
              </p>
            </div>
          </div>

          <div className="mt-14 border-t border-[#081554]/14 pt-6 text-xs text-[#565D7D] dark:border-[#F5F4EE]/14 dark:text-[#A7ABB5]">
            <p>{t("rights")}</p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Booking Bar (< 768px) */}
      <div className="fixed bottom-0 inset-x-0 z-40 border-t border-[#081554]/15 bg-[#F5F4EE]/96 px-4 pt-2.5 pb-[calc(0.65rem+env(safe-area-inset-bottom))] backdrop-blur-md dark:border-[#F5F4EE]/15 dark:bg-[#050B2E]/96 md:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2">
          <a
            href="#booking"
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#081554] px-4 text-xs font-semibold text-[#F5F4EE] dark:bg-[#D8BD4E] dark:text-[#081554]"
          >
            <Calendar className="size-3.5" />
            <span>{tMobile("bookNow")}</span>
          </a>

          <a
            href={`https://wa.me/${DR_ESLAM_CONTACT.whatsappNumber}?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-[#081554]/20 bg-white px-4 text-xs font-semibold text-[#081554] dark:border-[#F5F4EE]/20 dark:bg-[#0B1346] dark:text-[#F5F4EE]"
          >
            <MessageCircle className="size-3.5 text-[#0B3BDB] dark:text-[#D8BD4E]" />
            <span>{tMobile("whatsapp")}</span>
          </a>

          <a
            href={`tel:${DR_ESLAM_CONTACT.phoneRaw}`}
            aria-label={tMobile("callAria")}
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#081554]/20 bg-white text-[#081554] dark:border-[#F5F4EE]/20 dark:bg-[#0B1346] dark:text-[#F5F4EE]"
          >
            <PhoneCall className="size-4" />
          </a>
        </div>
      </div>
    </>
  );
}
