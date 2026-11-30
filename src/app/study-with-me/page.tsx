"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { StudyTimer } from "@/components/StudyTimer";
import { BookOpen, Image as ImageIcon } from "lucide-react";
import { MediaItem } from "@/lib/db/types";

export default function StudyWithMePage() {
  const [gregorianDate, setGregorianDate] = React.useState("");
  const [hijriDate, setHijriDate] = React.useState("");
  const [time, setTime] = React.useState("");
  const [wallpapers, setWallpapers] = React.useState<MediaItem[]>([]);
  const [selectedWallpaper, setSelectedWallpaper] = React.useState<string | null>(null);

  React.useEffect(() => {
    fetch("/api/media?type=wallpaper")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          setWallpapers(data.data);
        }
      })
      .catch(() => {});
  }, []);

  React.useEffect(() => {
    // Client-side only rendering for dates/times to avoid hydration mismatch
    const updateTime = () => {
      const now = new Date();
      
      const gregorianOptions: Intl.DateTimeFormatOptions = { 
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
      };
      setGregorianDate(now.toLocaleDateString('ar-EG', gregorianOptions));
      
      const hijriOptions: Intl.DateTimeFormatOptions = { 
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', calendar: 'islamic-umalqura' 
      };
      try {
        setHijriDate(new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', hijriOptions).format(now));
      } catch {
        setHijriDate("التاريخ الهجري غير مدعوم في هذا المتصفح");
      }

      setTime(now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }));
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-background flex flex-col relative overflow-hidden py-12 md:py-20 transition-all duration-700">
      {/* Background wallpaper image if selected */}
      {selectedWallpaper && (
        <div 
          className="absolute inset-0 bg-cover bg-center z-0 transition-opacity duration-700 opacity-20 dark:opacity-30 pointer-events-none scale-105"
          style={{ backgroundImage: `url(${selectedWallpaper})` }}
        />
      )}

      {/* Distraction-free subtle atmospheric ambient background */}
      <div className="ambient-glow-circle top-10 left-1/3 w-96 h-96 bg-primary/10" />
      <div className="ambient-glow-circle bottom-10 right-1/3 w-96 h-96 bg-accent/10" />

      <div className="container mx-auto px-4 md:px-8 flex-1 flex flex-col items-center justify-center relative z-10 max-w-4xl">
        
        {/* Header / Date & Time Showcase */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold border border-primary/20">
            <BookOpen className="w-3.5 h-3.5" />
            <span>مساحة الورد والسكينة</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-heading font-bold text-foreground tracking-tight">
            خُد وقتك مع القرآن
          </h1>

          <p className="text-sm md:text-base text-muted-foreground max-w-md mx-auto leading-relaxed">
            مساحة هادئة خالية من المشتتات تعينك على تلاوة كتاب الله والتدبر في آياته الكريمة.
          </p>
          
          {/* Live digital time clock */}
          <div className="pt-6 flex flex-col items-center">
            <span className="text-6xl md:text-8xl font-bold font-mono tracking-widest text-foreground select-none" dir="ltr">
              {time || "00:00"}
            </span>
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-muted-foreground mt-4 text-xs md:text-sm bg-surface-secondary/50 px-4 py-2 rounded-full border border-border/60">
              <span className="font-semibold text-foreground">{hijriDate}</span>
              <span className="hidden sm:inline text-border">•</span>
              <span>{gregorianDate}</span>
            </div>
          </div>
        </div>

        {/* Wallpaper Atmosphere Selector */}
        {wallpapers.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            <span className="text-xs text-muted-foreground me-1 inline-flex items-center gap-1">
              <ImageIcon className="w-3.5 h-3.5 text-primary" />
              أجواء الخلفية:
            </span>
            <button
              onClick={() => setSelectedWallpaper(null)}
              className={`text-xs px-3 py-1 rounded-full border transition-all ${
                selectedWallpaper === null
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-surface-secondary/60 text-muted-foreground border-border/60 hover:text-foreground"
              }`}
            >
              هادئ افتراضي
            </button>
            {wallpapers.map((w) => (
              <button
                key={w.id}
                onClick={() => setSelectedWallpaper(w.url)}
                className={`text-xs px-3 py-1 rounded-full border transition-all truncate max-w-[160px] ${
                  selectedWallpaper === w.url
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-surface-secondary/60 text-muted-foreground border-border/60 hover:text-foreground"
                }`}
                title={w.title}
              >
                {w.title}
              </button>
            ))}
          </div>
        )}

        {/* Focus Timer Component */}
        <div className="w-full my-4">
          <StudyTimer />
        </div>

        {/* Noble Quranic Quote in Traditional Naskh with Illuminated Manuscript Frame */}
        <div className="mt-14 text-center max-w-xl mx-auto p-6 md:p-8 rounded-3xl manuscript-frame-gold bg-surface border border-accent/60 shadow-elevated">
          <p className="font-quran text-2xl md:text-3xl text-foreground font-semibold mb-2">
            «وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا»
          </p>
          <span className="text-xs text-secondary font-medium block">
            سورة المزمل - الآية 4
          </span>
          <div className="pt-4 mt-4 border-t border-border-subtle">
            <Button asChild variant="outline" size="sm" className="gap-2 text-xs rounded-xl border-accent/40 text-foreground hover:bg-surface-secondary btn-interactive">
              <Link href="/quran">
                <BookOpen className="w-3.5 h-3.5 text-accent" />
                <span>الانتقال إلى المصحف الشريف لقراءة السور كاملة</span>
              </Link>
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
