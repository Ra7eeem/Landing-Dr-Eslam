"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useTranslations } from "next-intl";
import { ShieldCheck } from "lucide-react";
import { DR_ESLAM_CONTACT } from "@/data/dr-eslam-data";

function AnimatedNumber({
  target,
  suffix,
}: {
  target: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let startTime: number | null = null;
    const duration = 1000;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [inView, target]);

  return (
    <span ref={ref} dir="ltr" className="tabular-nums">
      {count.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export function TrustCredentialsBar() {
  const t = useTranslations("Trust");

  const stats = [
    {
      value: 13,
      suffix: "+",
      label: t("stats.s1.label"),
      sublabel: t("stats.s1.sublabel"),
    },
    {
      value: 5300,
      suffix: "+",
      label: t("stats.s2.label"),
      sublabel: t("stats.s2.sublabel"),
    },
    {
      value: 28,
      suffix: "+",
      label: t("stats.s3.label"),
      sublabel: t("stats.s3.sublabel"),
    },
    {
      value: 4,
      suffix: "",
      label: t("stats.s4.label"),
      sublabel: t("stats.s4.sublabel"),
    },
  ];

  const verifications = [
    {
      id: "scfhs",
      status: t("badges.scfhs.status"),
      authority: t("badges.scfhs.authority"),
      detail: t("badges.scfhs.rank"),
    },
    {
      id: "dataflow",
      status: `ID: ${DR_ESLAM_CONTACT.dataflowId}`,
      authority: t("badges.dataflow.authority"),
      detail: t("badges.dataflow.rank"),
    },
    {
      id: "egypt",
      status: t("badges.egypt.status"),
      authority: t("badges.egypt.authority"),
      detail: t("badges.egypt.specialty"),
    },
  ];

  return (
    <section
      aria-label="Credentials and Clinical Metrics"
      className="border-y border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-[#0D1320]"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-8 lg:px-12">
        {/* Clean Architectural 4-Metric Ledger */}
        <div className="grid grid-cols-2 gap-y-8 py-10 sm:py-12 lg:grid-cols-4 lg:gap-y-0">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="px-2 sm:px-6 first:ps-0 lg:border-s lg:border-slate-200/80 lg:first:border-s-0 dark:lg:border-slate-800/80"
            >
              <p className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                <AnimatedNumber target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#0F172A] dark:text-slate-200">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {stat.sublabel}
              </p>
            </div>
          ))}
        </div>

        {/* Hairline Primary-Source Accreditations Strip */}
        <div className="grid gap-6 border-t border-slate-200/80 py-8 dark:border-slate-800/80 lg:grid-cols-3 lg:gap-8">
          {verifications.map((item) => (
            <div key={item.id} className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#0F766E] dark:text-[#2DD4BF]" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-slate-100">
                    {item.authority}
                  </h3>
                  <span
                    dir="ltr"
                    className="rounded border border-slate-200 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300"
                  >
                    {item.status}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
