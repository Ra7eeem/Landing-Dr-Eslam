"use client";

import React from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/lib/utils";

interface BrandLogoProps {
  showText?: boolean;
  showTagline?: boolean;
  size?: "sm" | "md" | "lg";
  href?: string;
  className?: string;
}

/**
 * Calm Swiss-style Clinic Identity integrating the extracted `/clinic-logo.svg`
 * with crisp Light & Dark mode typography.
 */
export function BrandLogo({
  showText = true,
  showTagline = false,
  size = "md",
  href = "#hero",
  className,
}: BrandLogoProps) {
  const t = useTranslations("Brand");

  const boxSize = {
    sm: 30,
    md: 36,
    lg: 48,
  }[size];

  const inner = (
    <span
      className={cn(
        "group inline-flex items-center gap-3 select-none min-w-0",
        className
      )}
    >
      <span
        style={{ width: boxSize, height: boxSize }}
        className="relative flex shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-white p-1.5 transition-colors duration-200 dark:border-slate-800 dark:bg-[#111827]"
      >
        <Image
          src="/clinic-logo.svg"
          alt={t("doctorName")}
          width={boxSize}
          height={boxSize}
          unoptimized
          className="h-full w-full object-contain"
        />
      </span>

      {showText && (
        <span className="flex flex-col min-w-0 text-start">
          <span
            className={cn(
              "truncate font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] transition-colors",
              size === "lg" ? "text-base sm:text-lg" : "text-sm sm:text-[15px]"
            )}
          >
            {t("doctorName")}
          </span>
          {showTagline && (
            <span className="truncate text-xs text-slate-500 dark:text-slate-400">
              {t("clinicTagline")}
            </span>
          )}
        </span>
      )}
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        aria-label={t("doctorName")}
        className="inline-flex min-w-0 focus:outline-none"
      >
        {inner}
      </a>
    );
  }

  return inner;
}
