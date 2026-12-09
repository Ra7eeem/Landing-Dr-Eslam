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

  // Strict 4-link editorial header
  const navItems = [
    { href: "#about", label: t("about") },
    { href: "#services", label: t("services") },
    { href: "#timeline", label: t("timeline") },
    { href: "#booking", label: t("booking") },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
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
          ? "bg-[#F5F4EE]/94 dark:bg-[#050B2E]/94 backdrop-blur-md border-b border-[#081554]/14 dark:border-[#F5F4EE]/15"
          : "bg-[#F5F4EE]/85 dark:bg-[#050B2E]/85 backdrop-blur-sm border-b border-[#081554]/8 dark:border-[#F5F4EE]/8"
      )}
    >
      <div className="mx-auto flex h-full w-full max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        {/* 1. Clinic Logo */}
        <BrandLogo size="md" showTagline={false} />

        {/* 2. 4 Essential Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8 xl:gap-10"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-[#565D7D] transition-colors duration-200 hover:text-[#081554] dark:text-[#A7ABB5] dark:hover:text-[#F5F4EE] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-center after:scale-x-0 after:bg-[#D8BD4E] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* 3. Compact Action Cluster */}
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
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#081554]/20 bg-white px-3 text-xs font-semibold text-[#081554] transition-colors hover:border-[#0B3BDB] dark:border-[#F5F4EE]/20 dark:bg-[#0B1346] dark:text-[#F5F4EE] dark:hover:border-[#D8BD4E] cursor-pointer disabled:opacity-50"
            >
              <Globe className="size-3.5 text-[#0B3BDB] dark:text-[#D8BD4E]" />
              <span>{currentLang.short}</span>
              <ChevronDown
                className={cn(
                  "size-3 text-[#565D7D] dark:text-[#A7ABB5] transition-transform duration-150",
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
                  className="absolute end-0 mt-2 w-36 overflow-hidden rounded-2xl border border-[#081554]/15 bg-[#F5F4EE] p-1 shadow-lg dark:border-[#F5F4EE]/15 dark:bg-[#0B1346]"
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
                          "flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-colors cursor-pointer",
                          active
                            ? "bg-[#E3E6F1] text-[#081554] font-semibold dark:bg-[#050B2E] dark:text-[#D8BD4E]"
                            : "text-[#565D7D] hover:bg-[#E3E6F1]/60 hover:text-[#081554] dark:text-[#A7ABB5] dark:hover:bg-[#050B2E]/50 dark:hover:text-[#F5F4EE]"
                        )}
                      >
                        <span>{opt.label}</span>
                        {active && (
                          <Check className="size-3.5 text-[#0B3BDB] dark:text-[#D8BD4E]" />
                        )}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Minimal Light/Dark Mode Toggle */}
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={t("themeToggleAria")}
            title={isDark ? t("lightMode") : t("darkMode")}
            className="inline-flex size-9 items-center justify-center rounded-full border border-[#081554]/20 bg-white text-[#081554] transition-colors hover:border-[#0B3BDB] dark:border-[#F5F4EE]/20 dark:bg-[#0B1346] dark:text-[#F5F4EE] dark:hover:border-[#D8BD4E] cursor-pointer"
          >
            {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>

          {/* Primary Pill CTA: Ink in Light, Mustard in Dark */}
          <a
            href="#booking"
            className="hidden sm:inline-flex h-9 items-center justify-center rounded-full bg-[#081554] px-5 text-xs sm:text-sm font-semibold text-[#F5F4EE] transition-opacity duration-200 hover:opacity-90 dark:bg-[#D8BD4E] dark:text-[#081554]"
          >
            {t("bookNow")}
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={t("menuAria")}
            className="inline-flex lg:hidden size-9 items-center justify-center rounded-full border border-[#081554]/20 bg-white text-[#081554] dark:border-[#F5F4EE]/20 dark:bg-[#0B1346] dark:text-[#F5F4EE] cursor-pointer"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="border-b border-[#081554]/15 bg-[#F5F4EE] px-6 py-5 shadow-lg dark:border-[#F5F4EE]/15 dark:bg-[#050B2E] lg:hidden"
          >
            <nav className="flex flex-col divide-y divide-[#081554]/12 dark:divide-[#F5F4EE]/12">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 text-sm font-medium text-[#081554] transition-colors hover:text-[#0B3BDB] dark:text-[#F5F4EE] dark:hover:text-[#D8BD4E]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-4">
              <a
                href="#booking"
                onClick={() => setMobileOpen(false)}
                className="flex h-11 w-full items-center justify-center rounded-full bg-[#081554] text-sm font-semibold text-[#F5F4EE] dark:bg-[#D8BD4E] dark:text-[#081554]"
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
