"use client";

import React from "react";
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
 * Clinic Logo matching Main.dc.html & Dark.dc.html:
 * Light: #081554, #0B3BDB, #D8BD4E, #081554
 * Dark:  #2A3A8C, #0B3BDB, #D8BD4E, #2A3A8C
 */
export function BrandLogo({
  showText = true,
  showTagline = false,
  size = "md",
  href = "#hero",
  className,
}: BrandLogoProps) {
  const t = useTranslations("Brand");

  const squareSize = size === "lg" ? "size-5" : size === "sm" ? "size-3.5" : "size-4";

  const inner = (
    <span
      className={cn(
        "group inline-flex items-center gap-3 select-none min-w-0",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="grid grid-cols-2 gap-[3px] shrink-0 transition-transform duration-200 group-hover:scale-105"
      >
        <span
          className={cn(
            squareSize,
            "rounded-[3px] bg-[#081554] dark:bg-[#2A3A8C] transition-colors"
          )}
        />
        <span className={cn(squareSize, "rounded-[3px] bg-[#0B3BDB]")} />
        <span className={cn(squareSize, "rounded-[3px] bg-[#D8BD4E]")} />
        <span
          className={cn(
            squareSize,
            "rounded-[3px] bg-[#081554] dark:bg-[#2A3A8C] transition-colors"
          )}
        />
      </span>

      {showText && (
        <span className="flex flex-col min-w-0 text-start">
          <span
            className={cn(
              "font-display truncate font-bold tracking-tight text-[#081554] dark:text-[#F5F4EE] transition-colors",
              size === "lg" ? "text-xl sm:text-2xl" : "text-lg sm:text-[21px]"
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
