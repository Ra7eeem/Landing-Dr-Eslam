"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useTransition,
} from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { setLocale } from "@/i18n/actions";
import type { Locale } from "@/i18n/config";

interface BookingAndTransitionContextValue {
  locale: Locale;
  dir: "rtl" | "ltr";
  isRTL: boolean;
  isSwitchingLanguage: boolean;
  switchLanguage: () => void;
  selectedService: string;
  setSelectedService: (service: string) => void;
  bookSpecificService: (serviceName: string) => void;
}

const BookingAndTransitionContext =
  createContext<BookingAndTransitionContextValue | null>(null);

export function BookingAndTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const rawLocale = useLocale();
  const locale: Locale = rawLocale === "en" ? "en" : "ar";
  const dir = locale === "ar" ? "rtl" : "ltr";
  const isRTL = locale === "ar";

  const tBrand = useTranslations("Brand");
  const router = useRouter();
  const [, startTransition] = useTransition();

  const [selectedService, setSelectedService] = useState<string>("");
  const [overlayState, setOverlayState] = useState<{
    active: boolean;
    target: Locale;
  }>({
    active: false,
    target: locale === "ar" ? "en" : "ar",
  });

  const minTimerDoneRef = useRef(false);
  const localeAppliedRef = useRef(false);

  // Sync <html> lang & dir attributes cleanly whenever locale changes
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
      document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    }
  }, [locale]);

  // Close the branded overlay once BOTH the minimum logo showcase duration AND the new locale are active
  useEffect(() => {
    if (!overlayState.active) return;
    if (locale === overlayState.target) {
      localeAppliedRef.current = true;
      if (minTimerDoneRef.current) {
        setOverlayState((prev) => ({ ...prev, active: false }));
      }
    }
  }, [locale, overlayState.active, overlayState.target]);

  const switchLanguage = useCallback(() => {
    if (overlayState.active) return;
    const nextLocale: Locale = locale === "ar" ? "en" : "ar";

    minTimerDoneRef.current = false;
    localeAppliedRef.current = false;

    setOverlayState({
      active: true,
      target: nextLocale,
    });

    // Minimum branded logo animation duration (720ms) for a crisp, luxurious feel
    window.setTimeout(() => {
      minTimerDoneRef.current = true;
      if (localeAppliedRef.current) {
        setOverlayState((prev) => ({ ...prev, active: false }));
      }
    }, 720);

    // Safety fallback timeout so overlay can never get stuck
    window.setTimeout(() => {
      setOverlayState((prev) =>
        prev.active ? { ...prev, active: false } : prev
      );
    }, 2200);

    // Trigger server cookie update + Next.js App Router refresh slightly after overlay fades in
    window.setTimeout(() => {
      startTransition(async () => {
        await setLocale(nextLocale);
        if (typeof document !== "undefined") {
          document.documentElement.lang = nextLocale;
          document.documentElement.dir = nextLocale === "ar" ? "rtl" : "ltr";
        }
        router.refresh();
      });
    }, 180);
  }, [locale, overlayState.active, router]);

  const bookSpecificService = useCallback((serviceName: string) => {
    setSelectedService(serviceName);
    if (typeof document !== "undefined") {
      const el = document.getElementById("booking");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, []);

  return (
    <BookingAndTransitionContext.Provider
      value={{
        locale,
        dir,
        isRTL,
        isSwitchingLanguage: overlayState.active,
        switchLanguage,
        selectedService,
        setSelectedService,
        bookSpecificService,
      }}
    >
      {children}

      {/* Branded Full-Screen Clinic Logo Language Switch Transition Overlay */}
      <AnimatePresence>
        {overlayState.active && (
          <motion.div
            key="branded-lang-overlay"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#061038]/95 backdrop-blur-2xl px-6 text-white select-none"
          >
            {/* Ambient Royal Blue & Sovereign Gold Glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: [0.85, 1.15, 1], opacity: [0.2, 0.45, 0.3] }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-[#1D4ED8]/35 blur-[90px]"
              />
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: [0.7, 1.1, 0.95], opacity: [0.15, 0.35, 0.25] }}
                transition={{ duration: 0.9, delay: 0.08, ease: "easeOut" }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-56 w-56 rounded-full bg-[#F5B800]/25 blur-[75px]"
              />
            </div>

            {/* Centered Clinic Logo Showcase */}
            <motion.div
              initial={{ scale: 0.82, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 1.06, opacity: 0, y: -8 }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col items-center text-center"
            >
              {/* Expanding Pulse Ring around Clinic Logo */}
              <div className="relative flex items-center justify-center">
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0.85, opacity: 0.75 }}
                  animate={{ scale: [0.9, 1.38], opacity: [0.7, 0] }}
                  transition={{
                    duration: 0.85,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                  className="absolute inset-0 rounded-[2rem] border-2 border-[#F5B800]/60"
                />

                <motion.div
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{
                    duration: 0.7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative flex size-24 sm:size-28 items-center justify-center rounded-[2rem] border border-white/20 bg-white/10 p-4 shadow-2xl shadow-black/40 backdrop-blur-md"
                >
                  <Image
                    src="/clinic-logo.svg"
                    alt="Dr. Eslam Clinic Logo"
                    width={96}
                    height={96}
                    unoptimized
                    className="h-full w-full object-contain drop-shadow-[0_6px_18px_rgba(245,184,0,0.28)]"
                  />
                </motion.div>
              </div>

              {/* Doctor & Clinic Identity */}
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.28 }}
                className="mt-6 text-xl sm:text-2xl font-extrabold tracking-tight text-white"
              >
                {overlayState.target === "ar"
                  ? "د. إسلام عبد الله محمد كريمة"
                  : "Dr. Eslam Abdallah Mohammed Karima"}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16, duration: 0.28 }}
                className="mt-1.5 text-xs sm:text-sm font-bold text-[#F5B800]"
              >
                {overlayState.target === "ar"
                  ? tBrand("switchingToAr")
                  : tBrand("switchingToEn")}
              </motion.p>

              {/* Animated Progress Bar */}
              <div className="mt-5 h-1.5 w-44 overflow-hidden rounded-full bg-white/12">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#F5B800] to-[#38BDF8]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </BookingAndTransitionContext.Provider>
  );
}

export function useLandingContext() {
  const ctx = useContext(BookingAndTransitionContext);
  if (!ctx) {
    throw new Error(
      "useLandingContext must be used inside BookingAndTransitionProvider"
    );
  }
  return ctx;
}
