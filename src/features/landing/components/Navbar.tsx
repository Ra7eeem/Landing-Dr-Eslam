"use client";

import React, {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { Check, ChevronDown, Globe, Menu, Moon, Sun, X } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { BrandLogo } from "./BrandLogo";
import { useLandingContext } from "../context/BookingAndTransitionContext";
import { cn } from "@/shared/lib/utils";

const LANGUAGE_OPTIONS: { code: Locale; short: string; label: string }[] = [
  { code: "ar", short: "AR", label: "العربية" },
  { code: "en", short: "EN", label: "English" },
  { code: "hi", short: "HI", label: "हिन्दी" },
];

export function Navbar() {
  const t = useTranslations("Nav");
  const { locale, switchLanguage, isSwitchingLanguage } = useLandingContext();
  const { resolvedTheme, setTheme } = useTheme();

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Strict 4-item limit per editorial architecture specification
  const navItems = [
    { href: "#about", label: t("about") },
    { href: "#services", label: t("services") },
    { href: "#timeline", label: t("timeline") },
    { href: "#booking", label: t("booking") },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setLangOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLangOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const currentLang =
    LANGUAGE_OPTIONS.find((item) => item.code === locale) || LANGUAGE_OPTIONS[0];
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <header
      className={cn(
        "sticky top-0 inset-x-0 z-50 h-[72px] lg:h-[78px] transition-colors duration-200",
        scrolled
          ? "bg-[#FAFAFA]/92 dark:bg-[#090D16]/92 backdrop-blur-md border-b border-slate-200/85 dark:border-slate-800/85"
          : "bg-[#FAFAFA]/80 dark:bg-[#090D16]/80 backdrop-blur-sm border-b border-slate-200/50 dark:border-slate-800/50"
      )}
    >
      <div className="mx-auto flex h-full w-full max-w-[1320px] items-center justify-between gap-4 px-6 sm:px-8 lg:px-12">
        {/* 1. Start: Cleanly Sized Clinic Logo */}
        <BrandLogo size="md" showTagline={false} />

        {/* 2. Center: Strictly 4 Essential Links with Generous Spacing */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8 xl:gap-10"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-[#0F172A] dark:text-slate-300 dark:hover:text-white after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-center after:scale-x-0 after:bg-[#0F766E] dark:after:bg-[#2DD4BF] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* 3. End: Compact Action Cluster (Language Dropdown + Theme Toggle + Book CTA) */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Language Dropdown (AR / EN / HI) */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              disabled={isSwitchingLanguage}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label={t("langMenuAria")}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:text-[#0F172A] dark:border-slate-800 dark:bg-[#111827] dark:text-slate-200 dark:hover:border-slate-700 cursor-pointer disabled:opacity-50"
            >
              <Globe className="size-3.5 text-[#0F766E] dark:text-[#2DD4BF]" />
              <span>{currentLang.short}</span>
              <ChevronDown
                className={cn(
                  "size-3 text-slate-400 transition-transform duration-150",
                  langOpen && "rotate-180"
                )}
              />
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  role="listbox"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="absolute end-0 mt-2 w-36 overflow-hidden rounded-xl border border-slate-200/90 bg-white p-1 shadow-lg shadow-slate-900/5 dark:border-slate-800 dark:bg-[#111827] dark:shadow-black/40"
                >
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const active = opt.code === locale;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => {
                          setLangOpen(false);
                          setMobileOpen(false);
                          switchLanguage(opt.code);
                        }}
                        className={cn(
                          "flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer",
                          active
                            ? "bg-slate-100 text-[#0F172A] font-semibold dark:bg-slate-800/80 dark:text-white"
                            : "text-slate-600 hover:bg-slate-50 hover:text-[#0F172A] dark:text-slate-300 dark:hover:bg-slate-800/40 dark:hover:text-white"
                        )}
                      >
                        <span>{opt.label}</span>
                        {active && (
                          <Check className="size-3.5 text-[#0F766E] dark:text-[#2DD4BF]" />
                        )}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Minimal Light/Dark Theme Icon Toggle */}
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={t("themeToggleAria")}
            title={isDark ? t("lightMode") : t("darkMode")}
            className="inline-flex size-9 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:text-[#0F172A] dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white cursor-pointer"
          >
            {isDark ? (
              <Sun className="size-4" />
            ) : (
              <Moon className="size-4" />
            )}
          </button>

          {/* Single Refined Book Appointment CTA */}
          <a
            href="#booking"
            className="hidden sm:inline-flex h-9 items-center justify-center rounded-lg bg-[#0F172A] px-4 text-xs sm:text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#0F766E] dark:bg-[#F8FAFC] dark:text-[#090D16] dark:hover:bg-[#2DD4BF]"
          >
            {t("bookNow")}
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={t("menuAria")}
            className="inline-flex lg:hidden size-9 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-slate-700 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-200 cursor-pointer"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Minimalist Mobile Dropdown Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="border-b border-slate-200 bg-[#FAFAFA] px-6 py-5 shadow-lg dark:border-slate-800 dark:bg-[#090D16] lg:hidden"
          >
            <nav className="flex flex-col divide-y divide-slate-200/70 dark:divide-slate-800/70">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 text-sm font-medium text-slate-700 transition-colors hover:text-[#0F766E] dark:text-slate-200 dark:hover:text-[#2DD4BF]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-4">
              <a
                href="#booking"
                onClick={() => setMobileOpen(false)}
                className="flex h-11 w-full items-center justify-center rounded-lg bg-[#0F172A] text-sm font-semibold text-white transition-colors hover:bg-[#0F766E] dark:bg-[#F8FAFC] dark:text-[#090D16]"
              >
                {t("bookNow")}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
