"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarCheck,
  FileDown,
  Globe,
  Menu,
  MessageCircle,
  PhoneCall,
  Stethoscope,
  X,
} from "lucide-react";
import { DR_ESLAM_CONTACT, HERO_CONTENT } from "@/data/dr-eslam-data";
import { useLanguage } from "../context/LanguageContext";
import { cn } from "@/shared/lib/utils";

const NAV_ITEMS = [
  { href: "#about", label: { ar: "عن الدكتور", en: "About" } },
  { href: "#services", label: { ar: "التخصصات والجراحات", en: "Specialties" } },
  { href: "#timeline", label: { ar: "المسيرة المهنية", en: "Career" } },
  { href: "#education-hub", label: { ar: "التعليم الطبي", en: "Education" } },
  { href: "#reviews", label: { ar: "آراء المرضى", en: "Reviews" } },
  { href: "#booking", label: { ar: "العيادات والحجز", en: "Clinics & Book" } },
  { href: "#faq", label: { ar: "أسئلة شائعة", en: "FAQ" } },
];

export function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/92 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_8px_30px_rgb(7,25,50,0.08)] py-2.5"
            : "bg-[#06162D]/75 backdrop-blur-md border-b border-white/10 py-3.5"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Brand Identity */}
          <a
            href="#hero"
            className="group flex items-center gap-3 min-w-0 focus:outline-none"
          >
            <div
              className={cn(
                "flex size-10 sm:size-11 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300",
                scrolled
                  ? "bg-gradient-to-br from-[#071932] to-[#0D9488] text-white border-[#0D9488]/20 shadow-md shadow-[#071932]/15"
                  : "bg-gradient-to-br from-[#C89D54] to-[#E5BE77] text-[#071932] border-white/20 shadow-lg shadow-black/20"
              )}
            >
              <Stethoscope className="size-5 stroke-[2.2]" />
            </div>
            <div className="min-w-0">
              <p
                className={cn(
                  "truncate text-sm sm:text-base font-extrabold tracking-tight transition-colors",
                  scrolled ? "text-[#071932]" : "text-white"
                )}
              >
                {t(HERO_CONTENT.shortName)}
              </p>
              <p
                className={cn(
                  "truncate text-[11px] sm:text-xs font-medium transition-colors",
                  scrolled ? "text-[#0D9488]" : "text-[#E5BE77]"
                )}
              >
                {lang === "ar"
                  ? "استشاري الأنف والأذن والحنجرة • SCFHS"
                  : "Consultant ENT & Head-Neck Surgeon"}
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-200",
                  scrolled
                    ? "text-slate-700 hover:bg-slate-100 hover:text-[#071932]"
                    : "text-slate-200 hover:bg-white/10 hover:text-white"
                )}
              >
                {t(item.label)}
              </a>
            ))}
          </nav>

          {/* Actions: Lang Switch + CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={
                lang === "ar" ? "Switch to English" : "التبديل إلى العربية"
              }
              className={cn(
                "inline-flex h-10 items-center gap-1.5 rounded-full border px-3.5 text-xs sm:text-sm font-bold transition-all cursor-pointer active:scale-95",
                scrolled
                  ? "border-slate-200 bg-slate-50 text-[#071932] hover:border-[#0D9488]/50 hover:bg-teal-50/50"
                  : "border-white/20 bg-white/10 text-white hover:bg-white/20"
              )}
            >
              <Globe className="size-3.5 text-[#0D9488]" />
              <span>{lang === "ar" ? "EN" : "العربية"}</span>
            </button>

            <a
              href={`tel:${DR_ESLAM_CONTACT.phoneRaw}`}
              className={cn(
                "hidden md:inline-flex size-10 items-center justify-center rounded-full border transition-all",
                scrolled
                  ? "border-slate-200 bg-slate-50 text-[#071932] hover:border-[#0D9488] hover:text-[#0D9488]"
                  : "border-white/20 bg-white/10 text-white hover:bg-white/20"
              )}
              aria-label={t(HERO_CONTENT.callCta)}
              title={DR_ESLAM_CONTACT.phoneDisplay}
            >
              <PhoneCall className="size-4" />
            </a>

            <a
              href="#booking"
              className={cn(
                "hidden sm:inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-bold transition-all duration-200 active:scale-95",
                scrolled
                  ? "bg-gradient-to-r from-[#071932] to-[#0D9488] text-white shadow-md shadow-[#0D9488]/20 hover:brightness-110"
                  : "bg-gradient-to-r from-[#C89D54] to-[#E5BE77] text-[#071932] shadow-lg shadow-[#C89D54]/25 hover:brightness-105"
              )}
            >
              <CalendarCheck className="size-4" />
              <span>{t(HERO_CONTENT.primaryCta)}</span>
            </a>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className={cn(
                "inline-flex xl:hidden size-10 items-center justify-center rounded-full border transition-all cursor-pointer active:scale-95",
                scrolled
                  ? "border-slate-200 bg-slate-100 text-[#071932]"
                  : "border-white/20 bg-white/10 text-white"
              )}
            >
              {mobileOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Luxury Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-[#040E1E]/70 backdrop-blur-sm xl:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-[62px] inset-x-3 z-50 max-h-[calc(100dvh-84px)] overflow-y-auto rounded-3xl border border-slate-200/90 bg-white/98 p-5 shadow-2xl xl:hidden"
            >
              <div className="grid gap-1.5">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-bold text-[#071932] transition-colors hover:bg-teal-50/70 active:bg-teal-100/60"
                  >
                    <span>{t(item.label)}</span>
                    <span className="text-xs font-semibold text-[#0D9488]">
                      ●
                    </span>
                  </a>
                ))}
              </div>

              <div className="my-4 h-px bg-slate-200/80" />

              <div className="grid gap-2.5">
                <a
                  href="#booking"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#071932] to-[#0D9488] px-5 text-base font-bold text-white shadow-lg shadow-[#071932]/20"
                >
                  <CalendarCheck className="size-5" />
                  <span>{t(HERO_CONTENT.primaryCta)}</span>
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`https://wa.me/${DR_ESLAM_CONTACT.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="flex h-11 items-center justify-center gap-2 rounded-2xl bg-[#16A34A] px-3 text-sm font-bold text-white"
                  >
                    <MessageCircle className="size-4" />
                    <span>{lang === "ar" ? "واتساب" : "WhatsApp"}</span>
                  </a>
                  <a
                    href={`tel:${DR_ESLAM_CONTACT.phoneRaw}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex h-11 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 text-sm font-bold text-[#071932]"
                  >
                    <PhoneCall className="size-4 text-[#0D9488]" />
                    <span dir="ltr">{DR_ESLAM_CONTACT.phoneDisplay}</span>
                  </a>
                </div>

                <a
                  href="/cv/Dr-Eslam-Karima-CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-11 items-center justify-center gap-2 rounded-2xl border border-[#C89D54]/40 bg-[#C89D54]/10 px-4 text-sm font-bold text-[#071932]"
                >
                  <FileDown className="size-4 text-[#B68639]" />
                  <span>
                    {lang === "ar"
                      ? "عرض السيرة الذاتية الرسمية (PDF)"
                      : "Download Official CV (PDF)"}
                  </span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
