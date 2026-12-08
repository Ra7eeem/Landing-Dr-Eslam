"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Award, CheckCircle2, ShieldCheck, Verified } from "lucide-react";
import { TRUST_STATS, VERIFICATION_BADGES } from "@/data/dr-eslam-data";
import { useLanguage } from "../context/LanguageContext";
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
    const duration = 1200;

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
  const { t } = useLanguage();

  return (
    <section
      aria-label="Credentials and Key Metrics"
      className="relative z-20 -mt-8 sm:-mt-12 pb-12 sm:pb-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Animated Metrics Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-8 shadow-[0_20px_50px_rgba(7,25,50,0.09)]"
        >
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {TRUST_STATS.map((stat, idx) => (
              <div
                key={idx}
                className={cn(
                  "flex flex-col justify-center rounded-2xl bg-slate-50/80 p-4 sm:p-5 text-center border border-slate-100 transition-all duration-300 hover:border-[#0D9488]/30 hover:bg-teal-50/30"
                )}
              >
                <p className="text-3xl sm:text-4xl font-black tracking-tight text-[#071932]">
                  <AnimatedNumber target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1.5 text-xs sm:text-sm font-extrabold text-[#0D9488]">
                  {t(stat.label)}
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs text-slate-500">
                  {t(stat.sublabel)}
                </p>
              </div>
            ))}
          </div>

          {/* 3 Official Verification Seals (SCFHS + DataFlow + Egyptian MOH/Syndicate/Fellowship) */}
          <div className="mt-6 grid gap-3.5 lg:grid-cols-3">
            {VERIFICATION_BADGES.map((badge, idx) => {
              const Icon =
                badge.tone === "emerald"
                  ? ShieldCheck
                  : badge.tone === "navy"
                  ? Verified
                  : Award;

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
                      "border-blue-200/90 bg-gradient-to-br from-slate-50 via-white to-blue-50/50",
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
                        badge.tone === "navy" && "bg-[#0B2545] text-white",
                        badge.tone === "gold" &&
                          "bg-gradient-to-br from-[#C89D54] to-[#B08338] text-white"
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
                              "bg-[#0B2545]/10 text-[#0B2545]",
                            badge.tone === "gold" &&
                              "bg-amber-500/15 text-amber-900"
                          )}
                        >
                          <CheckCircle2 className="size-3" />
                          {t(badge.status)}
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
                      <h3 className="mt-1.5 text-sm font-extrabold text-[#071932]">
                        {t(badge.authority)}
                      </h3>
                      <p className="mt-0.5 text-xs font-bold text-[#0D9488]">
                        {t(badge.rank)}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">
                        {t(badge.specialty)}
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
