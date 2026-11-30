import type { Metadata } from "next";
import * as React from "react";
import {
  Alexandria,
  IBM_Plex_Sans_Arabic,
  Amiri,
  Noto_Naskh_Arabic
} from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AdminViewerBar } from "@/components/layout/AdminViewerBar";
import { PageTransition } from "@/components/PageTransition";

const uthmanicHafs = localFont({
  src: [
    {
      path: "../../public/fonts/UthmanicHafs1Ver18.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/UthmanicHafs1Ver18.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-uthmanic",
  display: "swap",
});

const alexandria = Alexandria({
  variable: "--font-alexandria",
  subsets: ["arabic", "latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-ibm-plex",
  subsets: ["arabic", "latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  display: "swap",
  weight: ["400", "700"],
});

const notoNaskh = Noto_Naskh_Arabic({
  variable: "--font-noto-naskh",
  subsets: ["arabic"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "استديو مجد الفاخر | استديو الإنتاج الصوتي والمرئي للقرآن الكريم | MAJD Luxury Quran Audio",
  description: "الاستديو الدولي الرائد في هندسة وإنتاج تلاوات القرآن الكريم بأعلى معايير النقاء الصوتي العالمي، المونتاج المرئي السينمائي 4K، والتزامن بالرسم العثماني لمصحف المدينة النبوية.",
  keywords: [
    "استديو مجد",
    "استديو قرآن فاخر",
    "هندسة صوتية قرآن",
    "تلاوات خاشعة",
    "مونتاج ريلز قرآن 4K",
    "تنقية صوت القرآن",
    "مصحف المدينة النبوية",
    "MAJD Quran Studio",
    "Luxury Islamic Audio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${alexandria.variable} ${ibmPlexArabic.variable} ${amiri.variable} ${notoNaskh.variable} ${uthmanicHafs.variable} font-sans antialiased bg-background text-foreground min-h-screen flex flex-col selection:bg-accent/20 selection:text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="cinematic-waves-bg" />
          <React.Suspense>
            <Header />
          </React.Suspense>
          <main className="flex-1 relative z-0">
            <React.Suspense>
              <PageTransition>{children}</PageTransition>
            </React.Suspense>
          </main>
          <Footer />
          <React.Suspense>
            <AdminViewerBar />
          </React.Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
}
