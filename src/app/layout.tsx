import React, { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/shared/components/ThemeProvider";
import { BookingAndTransitionProvider } from "@/features/landing/context/BookingAndTransitionContext";
import { isRtlLocale } from "@/i18n/config";
import "./globals.css";

const cairo = localFont({
  src: [
    {
      path: "./fonts/Cairo-Arabic.woff2",
      weight: "200 900",
      style: "normal",
    },
    {
      path: "./fonts/Cairo-Latin.woff2",
      weight: "200 900",
      style: "normal",
    },
  ],
  variable: "--font-cairo",
  display: "swap",
});

const plusJakarta = localFont({
  src: "./fonts/PlusJakartaSans-Latin.woff2",
  weight: "200 800",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
});

const notoDevanagari = localFont({
  src: "./fonts/NotoSansDevanagari.woff2",
  weight: "400 800",
  style: "normal",
  variable: "--font-devanagari",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAFA" },
    { media: "(prefers-color-scheme: dark)", color: "#090D16" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title:
    "Dr. Eslam Abdallah Karima | Consultant Otolaryngologist (ENT) & Head-Neck Surgeon",
  description:
    "Official medical practice of Dr. Eslam Abdallah Mohammed Karima — Consultant Otolaryngologist (ENT) & Head & Neck Surgeon, Deputy Head of ENT Dept. & Head of Clinical Research at Kafr El-Sheikh General Hospital, SCFHS Accredited Consultant, and Official Egyptian Fellowship Trainer.",
  openGraph: {
    type: "website",
    title:
      "Dr. Eslam Abdallah Mohammed Karima | Consultant ENT & Head-Neck Surgeon",
    description:
      "Over 13 years of surgical and academic excellence in Endoscopic Sinus Surgery, Microscopic & Endoscopic Otology, Coblation Sleep Surgery, and Head & Neck Surgery.",
    images: [
      {
        url: "/profile-doctor.png",
        width: 1008,
        height: 1420,
        alt: "Dr. Eslam Abdallah Mohammed Karima",
      },
    ],
  },
};

async function IntlProviderShell({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const messages = await getMessages();
  const dir = isRtlLocale(locale) ? "rtl" : "ltr";

  return (
    <div
      dir={dir}
      lang={locale}
      className="min-h-dvh flex flex-col bg-[#FAFAFA] text-[#0F172A] dark:bg-[#090D16] dark:text-[#F8FAFC] transition-colors duration-200"
    >
      <NextIntlClientProvider locale={locale} messages={messages}>
        <BookingAndTransitionProvider>{children}</BookingAndTransitionProvider>
        <Toaster position="top-center" dir={dir} richColors closeButton />
      </NextIntlClientProvider>
    </div>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${cairo.variable} ${plusJakarta.variable} ${notoDevanagari.variable} antialiased`}
    >
      <body className="min-h-dvh flex flex-col bg-[#FAFAFA] text-[#0F172A] dark:bg-[#090D16] dark:text-[#F8FAFC] selection:bg-[#0F766E]/15 selection:text-[#0F766E] dark:selection:bg-[#2DD4BF]/20 dark:selection:text-[#2DD4BF]">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
        >
          <Suspense
            fallback={
              <div className="min-h-dvh bg-[#FAFAFA] dark:bg-[#090D16]" />
            }
          >
            <IntlProviderShell>{children}</IntlProviderShell>
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
}
