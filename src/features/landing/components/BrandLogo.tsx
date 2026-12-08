"use client";

import React from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showText?: boolean;
  showTagline?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
  href?: string;
  className?: string;
}

/**
 * Extracted Clinic Logo from Dr. Eslam's Clinic Management System
 * Combines `/clinic-logo.svg` (the 4-square rounded geometric clinic emblem)
 * with localized typography via `next-intl`.
 */
export function BrandLogo({
  variant = "light",
  showText = true,
  showTagline = true,
  size = "md",
  href = "#hero",
  className,
}: BrandLogoProps) {
  const t = useTranslations("Brand");
  const isLight = variant === "light";

  const iconDimensions = {
    sm: 32,
    md: 40,
    lg: 56,
    xl: 76,
  }[size];

  const inner = (
    <span
      className={cn(
        "group inline-flex items-center gap-3 select-none min-w-0",
        className
      )}
    >
      {/* Extracted Clinic Logo Asset (`/clinic-logo.svg`) inside polished emblem container */}
      <span
        style={{ width: iconDimensions, height: iconDimensions }}
        className={cn(
          "relative flex shrink-0 items-center justify-center rounded-2xl border p-1.5 transition-transform duration-300 group-hover:scale-105",
          isLight
            ? "border-white/18 bg-white/10 shadow-lg shadow-black/20 backdrop-blur-sm"
            : "border-slate-200 bg-white shadow-md shadow-[#0A164E]/10"
        )}
      >
        <Image
          src="/clinic-logo.svg"
          alt={t("doctorName")}
          width={iconDimensions}
          height={iconDimensions}
          unoptimized
          className="h-full w-full object-contain"
        />
      </span>

      {showText && (
        <span className="flex flex-col min-w-0 text-start">
          <span
            className={cn(
              "truncate font-extrabold tracking-tight transition-colors",
              size === "lg" || size === "xl"
                ? "text-lg sm:text-2xl"
                : "text-sm sm:text-base",
              isLight ? "text-white" : "text-[#0A164E]"
            )}
          >
            {t("doctorName")}
          </span>
          {showTagline && (
            <span
              className={cn(
                "truncate text-[11px] sm:text-xs font-semibold transition-colors",
                isLight ? "text-[#F5B800]" : "text-[#1D4ED8]"
              )}
            >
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
