"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  CalendarCheck,
  FileDown,
  Globe,
  Menu,
  MessageCircle,
  PhoneCall,
  X,
} from "lucide-react";
import { DR_ESLAM_CONTACT } from "@/data/dr-eslam-data";
import { BrandLogo } from "./BrandLogo";
import { useLandingContext } from "../context/BookingAndTransitionContext";
import { cn } from "@/shared/lib/utils";

export function Navbar() {
  const t = useTranslations("Nav");
  const { switchLanguage, isSwitchingLanguage } = useLandingContext();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "#about", label: t("about") },
    { href: "#services", label: t("services") },
    { href: "#timeline", label: t("timeline") },
    { href: "#education-hub", label: t("education") },
    { href: "#reviews", label: t("reviews") },
    { href: "#booking", label: t("booking") },
    { href: "#faq", label: t("faq") },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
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
            ? "bg-[#0A164E]/94 backdrop-blur-xl border-b border-white/12 shadow-[0_10px_30px_rgba(6,16,56,0.28)] py-2.5"
            : "bg-[#0A164E]/80 backdrop-blur-md border-b border-white/10 py-3.5"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2.5 px-4 sm:px-6 lg:px-8">
          {/* Extracted Clinic Logo + Doctor Name */}
          <BrandLogo variant="light" size="md" />

          {/* Desktop Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm font-semibold text-white/85 transition-all duration-200 hover:bg-white/10 hover:text-[#F5B800]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions: Branded Language Switcher + Call + Book Appointment + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                switchLanguage();
              }}
              disabled={isSwitchingLanguage}
              aria-label={t("switchLangAria")}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 text-xs sm:text-sm font-bold text-white transition-all hover:border-[#F5B800]/60 hover:bg-white/18 cursor-pointer active:scale-95 disabled:opacity-60"
            >
              <Globe className="size-3.5 text-[#F5B800]" />
              <span>{t("switchLangLabel")}</span>
            </button>

            <a
              href={`tel:${DR_ESLAM_CONTACT.phoneRaw}`}
              className="hidden md:inline-flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all hover:border-[#F5B800] hover:text-[#F5B800]"
              aria-label={t("directCall")}
              title={DR_ESLAM_CONTACT.phoneDisplay}
            >
              <PhoneCall className="size-4" />
            </a>

            <a
              href="#booking"
              className="hidden sm:inline-flex h-10 items-center gap-2 rounded-full bg-[#F5B800] px-5 text-sm font-extrabold text-[#0A164E] shadow-lg shadow-[#F5B800]/25 transition-all duration-200 hover:bg-amber-400 hover:scale-[1.02] active:scale-95"
            >
              <CalendarCheck className="size-4 stroke-[2.3]" />
              <span>{t("bookNow")}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={t("menuAria")}
              className="inline-flex xl:hidden size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all hover:bg-white/20 cursor-pointer active:scale-95"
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

      {/* Mobile Full-Bleed Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-[#050C2A]/75 backdrop-blur-sm xl:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-[66px] inset-x-3 z-50 max-h-[calc(100dvh-86px)] overflow-y-auto rounded-3xl border border-white/15 bg-[#0A164E]/98 p-5 text-white shadow-2xl xl:hidden"
            >
              <div className="grid gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-bold text-white/95 transition-colors hover:bg-white/10 active:bg-white/15"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs font-bold text-[#F5B800]">●</span>
                  </a>
                ))}
              </div>

              <div className="my-4 h-px bg-white/12" />

              <div className="grid gap-2.5">
                <a
                  href="#booking"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#F5B800] px-5 text-base font-extrabold text-[#0A164E] shadow-lg shadow-[#F5B800]/25"
                >
                  <CalendarCheck className="size-5" />
                  <span>{t("bookNow")}</span>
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
                    <span>{t("whatsapp")}</span>
                  </a>
                  <a
                    href={`tel:${DR_ESLAM_CONTACT.phoneRaw}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex h-11 items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-3 text-xs sm:text-sm font-bold text-white"
                  >
                    <PhoneCall className="size-4 text-[#F5B800] shrink-0" />
                    <span dir="ltr" className="truncate">
                      {DR_ESLAM_CONTACT.phoneDisplay}
                    </span>
                  </a>
                </div>

                <a
                  href="/cv/Dr-Eslam-Karima-CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-11 items-center justify-center gap-2 rounded-2xl border border-[#F5B800]/40 bg-[#F5B800]/12 px-4 text-sm font-bold text-[#F5B800]"
                >
                  <FileDown className="size-4" />
                  <span>{t("downloadCv")}</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
