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

const reemKufi = localFont({
  src: [
    {
      path: "./fonts/ReemKufi-500-arabic.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/ReemKufi-500-latin.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/ReemKufi-700-arabic.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/ReemKufi-700-latin.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-reem-kufi",
  display: "swap",
});

const ibmPlexArabic = localFont({
  src: [
    {
      path: "./fonts/IBMPlexSansArabic-400-arabic.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/IBMPlexSansArabic-400-latin.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/IBMPlexSansArabic-500-arabic.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/IBMPlexSansArabic-500-latin.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/IBMPlexSansArabic-600-arabic.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/IBMPlexSansArabic-600-latin.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-ibm-plex",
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
    { media: "(prefers-color-scheme: light)", color: "#F5F4EE" },
    { media: "(prefers-color-scheme: dark)", color: "#050B2E" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title:
    "د. إسلام عبد الله كريمة | استشاري جراحة الأنف والأذن والحنجرة — Dr. Eslam Karima",
  description:
    "الموقع الرسمي للدكتور إسلام عبد الله محمد كريمة — استشاري جراحة الأنف والأذن والحنجرة وجراحات الرأس والرقبة، نائب رئيس قسم الأنف والأذن ورئيس قسم الأبحاث الإكلينيكية بمستشفى كفر الشيخ العام، مدرب الزمالة المصرية، واستشاري معتمد بالهيئة السعودية للتخصصات الصحية (SCFHS).",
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
      className="min-h-dvh flex flex-col bg-[#F5F4EE] text-[#081554] dark:bg-[#050B2E] dark:text-[#F5F4EE] transition-colors duration-200"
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
      className={`${reemKufi.variable} ${ibmPlexArabic.variable} ${plusJakarta.variable} ${notoDevanagari.variable} antialiased`}
    >
      <body className="min-h-dvh flex flex-col bg-[#F5F4EE] text-[#081554] dark:bg-[#050B2E] dark:text-[#F5F4EE] selection:bg-[#D8BD4E]/35 selection:text-[#081554] dark:selection:bg-[#D8BD4E]/30 dark:selection:text-[#F5F4EE]">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Suspense
            fallback={
              <div className="min-h-dvh bg-[#F5F4EE] dark:bg-[#050B2E]" />
            }
          >
            <IntlProviderShell>{children}</IntlProviderShell>
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
}
