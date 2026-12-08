"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useLandingContext } from "../context/BookingAndTransitionContext";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { TrustCredentialsBar } from "./TrustCredentialsBar";
import { AboutSection } from "./AboutSection";
import { ServicesSection } from "./ServicesSection";
import { TimelineAndAcademicSection } from "./TimelineAndAcademicSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { BookingAndLocationsSection } from "./BookingAndLocationsSection";
import { FaqSection } from "./FaqSection";
import { FooterAndMobileBar } from "./FooterAndMobileBar";
import { cn } from "@/shared/lib/utils";

export function LandingPageClient() {
  const { isRTL } = useLandingContext();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="relative min-h-dvh flex flex-col overflow-x-clip">
      {/* Luxury Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className={cn(
          "fixed top-0 inset-x-0 z-[60] h-1 bg-gradient-to-r from-[#F5B800] via-[#38BDF8] to-[#1D4ED8] pointer-events-none",
          isRTL ? "origin-right" : "origin-left"
        )}
      />

      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <TrustCredentialsBar />
        <AboutSection />
        <ServicesSection />
        <TimelineAndAcademicSection />
        <TestimonialsSection />
        <BookingAndLocationsSection />
        <FaqSection />
      </main>

      <FooterAndMobileBar />
    </div>
  );
}
