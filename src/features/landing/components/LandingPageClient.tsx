"use client";

import React from "react";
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

export function LandingPageClient() {
  return (
    <div className="relative min-h-dvh flex flex-col overflow-x-clip bg-[#FAFAFA] text-[#0F172A] dark:bg-[#090D16] dark:text-[#F8FAFC]">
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
