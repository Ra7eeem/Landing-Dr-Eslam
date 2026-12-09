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
import { isRtlLocale, type Locale } from "@/i18n/config";

interface BookingAndTransitionContextValue {
  locale: Locale;
  dir: "rtl" | "ltr";
  isRTL: boolean;
  isSwitchingLanguage: boolean;
  switchLanguage: (targetLocale: Locale) => void;
  selectedService: string;
  setSelectedService: (service: string) => void;
  bookSpecificService: (serviceName: string) => void;
}

const BookingAndTransitionContext =
  createContext<BookingAndTransitionContextValue | null>(null);

const TARGET_DOCTOR_NAMES: Record<Locale, string> = {
  ar: "د. إسلام عبد الله محمد كريمة",
  en: "Dr. Eslam Abdallah Mohammed Karima",
  hi: "डॉ. इस्लाम अब्दुल्ला मोहम्मद करीमा",
};

export function BookingAndTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const rawLocale = useLocale();
  const locale: Locale =
    rawLocale === "en" ? "en" : rawLocale === "hi" ? "hi" : "ar";
  const isRTL = isRtlLocale(locale);
  const dir = isRTL ? "rtl" : "ltr";

  const tBrand = useTranslations("Brand");
  const router = useRouter();
  const [, startTransition] = useTransition();

  const [selectedService, setSelectedService] = useState<string>("");
  const [overlayState, setOverlayState] = useState<{
    active: boolean;
    target: Locale;
  }>({
    active: false,
    target: "en",
  });

  const minTimerDoneRef = useRef(false);
  const localeAppliedRef = useRef(false);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
      document.documentElement.dir = isRtlLocale(locale) ? "rtl" : "ltr";
    }
  }, [locale]);

  useEffect(() => {
    if (!overlayState.active) return;
    if (locale === overlayState.target) {
      localeAppliedRef.current = true;
      if (minTimerDoneRef.current) {
        setOverlayState((prev) => ({ ...prev, active: false }));
      }
    }
  }, [locale, overlayState.active, overlayState.target]);

  const switchLanguage = useCallback(
    (nextLocale: Locale) => {
      if (overlayState.active || nextLocale === locale) return;

      minTimerDoneRef.current = false;
      localeAppliedRef.current = false;

      setOverlayState({
        active: true,
        target: nextLocale,
      });

      window.setTimeout(() => {
        minTimerDoneRef.current = true;
        if (localeAppliedRef.current) {
          setOverlayState((prev) => ({ ...prev, active: false }));
        }
      }, 650);

      window.setTimeout(() => {
        setOverlayState((prev) =>
          prev.active ? { ...prev, active: false } : prev
        );
      }, 2000);

      window.setTimeout(() => {
        startTransition(async () => {
          await setLocale(nextLocale);
          if (typeof document !== "undefined") {
            document.documentElement.lang = nextLocale;
            document.documentElement.dir = isRtlLocale(nextLocale)
              ? "rtl"
              : "ltr";
          }
          router.refresh();
        });
      }, 150);
    },
    [locale, overlayState.active, router]
  );

  const bookSpecificService = useCallback((serviceName: string) => {
    setSelectedService(serviceName);
    if (typeof document !== "undefined") {
      const el = document.getElementById("booking");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, []);

  const switchingMessage =
    overlayState.target === "ar"
      ? tBrand("switchingToAr")
      : overlayState.target === "hi"
      ? tBrand("switchingToHi")
      : tBrand("switchingToEn");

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

      {/* Branded Clinic Logo Language Switch Overlay (Paper/Ink in Light, Night/Mustard in Dark) */}
      <AnimatePresence>
        {overlayState.active && (
          <motion.div
            key="branded-lang-overlay"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#F5F4EE]/97 text-[#081554] dark:bg-[#050B2E]/97 dark:text-[#F5F4EE] backdrop-blur-xl px-6 select-none"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.98, opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center"
            >
              <div className="relative flex items-center justify-center">
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0.92, opacity: 0.5 }}
                  animate={{ scale: [0.95, 1.24], opacity: [0.45, 0] }}
                  transition={{
                    duration: 1.1,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                  className="absolute inset-0 rounded-2xl border border-[#0B3BDB]/40 dark:border-[#D8BD4E]/50"
                />
                <motion.div
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{
                    duration: 0.9,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="flex size-20 items-center justify-center rounded-2xl border border-[#081554]/15 bg-white p-3.5 shadow-sm dark:border-[#F5F4EE]/20 dark:bg-[#0B1346]"
                >
                  <Image
                    src="/clinic-logo.svg"
                    alt="Clinic Logo"
                    width={64}
                    height={64}
                    unoptimized
                    className="h-full w-full object-contain"
                  />
                </motion.div>
              </div>

              <p className="font-display mt-5 text-lg sm:text-xl font-bold tracking-tight text-[#081554] dark:text-[#F5F4EE]">
                {TARGET_DOCTOR_NAMES[overlayState.target]}
              </p>

              <p className="mt-1 text-xs font-medium text-[#565D7D] dark:text-[#A7ABB5]">
                {switchingMessage}
              </p>

              <div className="mt-4 h-0.5 w-36 overflow-hidden rounded-full bg-[#E3E6F1] dark:bg-[#0B1346]">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full bg-[#081554] dark:bg-[#D8BD4E]"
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
