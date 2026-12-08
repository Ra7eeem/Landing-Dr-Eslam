import type { Metadata, Viewport } from "next";
import { Cairo, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#071932",
};

export const metadata: Metadata = {
  title:
    "د. إسلام عبد الله كريمة | استشاري جراحة الأنف والأذن والحنجرة وجراحات الرأس والرقبة — Dr. Eslam Karima",
  description:
    "الموقع الرسمي للدكتور إسلام عبد الله محمد كريمة — استشاري جراحة الأنف والأذن والحنجرة وجراحات الرأس والرقبة، نائب رئيس قسم الأنف والأذن ورئيس قسم الأبحاث الإكلينيكية بمستشفى كفر الشيخ العام، مدرب الزمالة المصرية، واستشاري معتمد بالهيئة السعودية للتخصصات الصحية (SCFHS). خبرة أكثر من 13 عاماً في مناظير الجيوب الأنفية، جراحات الأذن الميكروسكوبية والمنظارية، وجراحات الشخير والكوبليشن.",
  keywords: [
    "دكتور إسلام عبد الله كريمة",
    "Dr. Eslam Abdallah Mohammed Karima",
    "استشاري أنف وأذن وحنجرة كفر الشيخ",
    "Consultant Otolaryngologist ENT",
    "جراحة مناظير الجيوب الأنفية FESS",
    "جراحة الأذن الميكروسكوبية والمنظارية",
    "جراحة الكوبليشن والشخير",
    "SCFHS ENT Consultant",
  ],
};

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
      <body className="min-h-dvh flex flex-col bg-[#F8FAFC] text-[#0B192C] selection:bg-[#0D9488]/20 selection:text-[#071932]">
        {children}
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}
