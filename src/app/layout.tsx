import React, { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { Toaster } from "sonner";
import { BookingAndTransitionProvider } from "@/features/landing/context/BookingAndTransitionContext";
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0A164E",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title:
    "د. إسلام عبد الله كريمة | استشاري جراحة الأنف والأذن والحنجرة وجراحات الرأس والرقبة — Dr. Eslam Karima",
  description:
    "عيادة د. إسلام عبد الله محمد كريمة — استشاري جراحة الأنف والأذن والحنجرة وجراحات الرأس والرقبة، نائب رئيس قسم الأنف والأذن ورئيس قسم الأبحاث الإكلينيكية بمستشفى كفر الشيخ العام، مدرب الزمالة المصرية، واستشاري معتمد بالهيئة السعودية للتخصصات الصحية (SCFHS).",
  openGraph: {
    type: "website",
    title:
      "د. إسلام عبد الله محمد كريمة | استشاري جراحة الأنف والأذن والحنجرة — Dr. Eslam Karima",
    description:
      "خبرة أكثر من 13 عاماً في جراحات مناظير الجيوب الأنفية، جراحات الأذن الميكروسكوبية والمنظارية، وجراحات الشخير والكوبليشن والرأس والرقبة.",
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
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <div
      dir={dir}
      lang={locale}
      className="min-h-dvh flex flex-col bg-[#F8FAFC] text-[#0B192C]"
    >
      <NextIntlClientProvider locale={locale} messages={messages}>
        <BookingAndTransitionProvider>{children}</BookingAndTransitionProvider>
        <Toaster
          position="top-center"
          dir={dir}
          richColors
          closeButton
        />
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
      className={`${cairo.variable} ${plusJakarta.variable} antialiased`}
    >
      <body className="min-h-dvh flex flex-col bg-[#F8FAFC] text-[#0B192C] selection:bg-[#F5B800]/30 selection:text-[#0A164E]">
        <Suspense
          fallback={
            <div className="min-h-dvh bg-[#0A164E] flex items-center justify-center">
              <div className="size-14 rounded-2xl border border-white/20 bg-white/10 animate-pulse" />
            </div>
          }
        >
          <IntlProviderShell>{children}</IntlProviderShell>
        </Suspense>
      </body>
    </html>
  );
}
