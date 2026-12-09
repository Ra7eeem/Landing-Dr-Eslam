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
 * Clinic Emblem & Identity matching the Design System:
 * Ink (#081554), Royal (#0B3BDB), Mustard (#D8BD4E), Paper (#F5F4EE)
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
    lg: 46,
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
        className="relative flex shrink-0 items-center justify-center rounded-xl border border-[#081554]/15 bg-white p-1.5 transition-transform duration-200 group-hover:scale-105 dark:border-[#F5F4EE]/20 dark:bg-[#0B1346]"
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
              "font-display truncate font-bold tracking-tight text-[#081554] dark:text-[#F5F4EE] transition-colors",
              size === "lg" ? "text-lg sm:text-xl" : "text-sm sm:text-base"
            )}
          >
            {t("doctorName")}
          </span>
          {showTagline && (
            <span className="truncate text-xs text-[#565D7D] dark:text-[#A7ABB5]">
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
