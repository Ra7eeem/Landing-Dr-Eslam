"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Lang, LocalizedText } from "@/data/dr-eslam-data";

interface LanguageContextValue {
  lang: Lang;
  dir: "rtl" | "ltr";
  isRTL: boolean;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (text: LocalizedText) => string;
  selectedService: string;
  setSelectedService: (service: string) => void;
  bookSpecificService: (serviceName: string) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ar");
  const [selectedService, setSelectedService] = useState<string>("");

  const setLang = (nextLang: Lang) => {
    setLangState(nextLang);
    if (typeof document !== "undefined") {
      document.documentElement.lang = nextLang;
      document.documentElement.dir = nextLang === "ar" ? "rtl" : "ltr";
    }
  };

  const toggleLang = () => {
    setLang(lang === "ar" ? "en" : "ar");
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const t = (text: LocalizedText) => text[lang];

  const bookSpecificService = (serviceName: string) => {
    setSelectedService(serviceName);
    if (typeof document !== "undefined") {
      const el = document.getElementById("booking");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        dir: lang === "ar" ? "rtl" : "ltr",
        isRTL: lang === "ar",
        setLang,
        toggleLang,
        t,
        selectedService,
        setSelectedService,
        bookSpecificService,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
