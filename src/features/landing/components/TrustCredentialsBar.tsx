"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useTranslations } from "next-intl";
import { Award, CheckCircle2, ShieldCheck, Verified } from "lucide-react";
import { DR_ESLAM_CONTACT } from "@/data/dr-eslam-data";
import { cn } from "@/shared/lib/utils";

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
    const duration = 1150;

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

  const badges = [
    {
      id: "scfhs",
      tone: "emerald" as const,
      Icon: ShieldCheck,
      status: t("badges.scfhs.status"),
      authority: t("badges.scfhs.authority"),
      rank: t("badges.scfhs.rank"),
      specialty: t("badges.scfhs.specialty"),
      code: undefined,
    },
    {
      id: "dataflow",
      tone: "navy" as const,
      Icon: Verified,
      status: t("badges.dataflow.status"),
      authority: t("badges.dataflow.authority"),
      rank: t("badges.dataflow.rank"),
      specialty: t("badges.dataflow.specialty"),
      code: `ID: ${DR_ESLAM_CONTACT.dataflowId}`,
    },
    {
      id: "egypt",
      tone: "gold" as const,
      Icon: Award,
      status: t("badges.egypt.status"),
      authority: t("badges.egypt.authority"),
      rank: t("badges.egypt.rank"),
      specialty: t("badges.egypt.specialty"),
      code: undefined,
    },
  ];

  return (
    <section
      aria-label="Credentials and Key Metrics"
      className="relative z-20 -mt-8 sm:-mt-12 pb-12 sm:pb-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-8 shadow-[0_20px_50px_rgba(10,22,78,0.09)]"
        >
          {/* 4 Animated Metric Counters */}
          <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-center rounded-2xl border border-slate-100 bg-slate-50/80 p-4 sm:p-5 text-center transition-all duration-300 hover:border-[#1D4ED8]/30 hover:bg-blue-50/30"
              >
                <p className="text-3xl sm:text-4xl font-black tracking-tight text-[#0A164E]">
                  <AnimatedNumber target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1.5 text-xs sm:text-sm font-extrabold text-[#1D4ED8]">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs text-slate-500">
                  {stat.sublabel}
                </p>
              </div>
            ))}
          </div>

          {/* 3 Official Accreditation Seals */}
          <div className="mt-6 grid gap-3.5 lg:grid-cols-3">
            {badges.map((badge, idx) => {
              const Icon = badge.Icon;
              return (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className={cn(
                    "group relative overflow-hidden rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md",
                    badge.tone === "emerald" &&
                      "border-emerald-200/90 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/50",
                    badge.tone === "navy" &&
                      "border-blue-200/90 bg-gradient-to-br from-blue-50/70 via-white to-slate-50",
                    badge.tone === "gold" &&
                      "border-amber-200/90 bg-gradient-to-br from-amber-50/80 via-white to-orange-50/30"
                  )}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={cn(
                        "flex size-11 shrink-0 items-center justify-center rounded-2xl shadow-sm",
                        badge.tone === "emerald" &&
                          "bg-emerald-600 text-white",
                        badge.tone === "navy" && "bg-[#0A164E] text-white",
                        badge.tone === "gold" &&
                          "bg-[#F5B800] text-[#0A164E]"
                      )}
                    >
                      <Icon className="size-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide",
                            badge.tone === "emerald" &&
                              "bg-emerald-600/12 text-emerald-800",
                            badge.tone === "navy" &&
                              "bg-[#1D4ED8]/10 text-[#0A164E]",
                            badge.tone === "gold" &&
                              "bg-amber-500/20 text-amber-950"
                          )}
                        >
                          <CheckCircle2 className="size-3" />
                          {badge.status}
                        </span>
                        {badge.code && (
                          <span
                            dir="ltr"
                            className="rounded-md bg-slate-900/5 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-700"
                          >
                            {badge.code}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1.5 text-sm font-extrabold text-[#0A164E]">
                        {badge.authority}
                      </h3>
                      <p className="mt-0.5 text-xs font-bold text-[#1D4ED8]">
                        {badge.rank}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">
                        {badge.specialty}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
