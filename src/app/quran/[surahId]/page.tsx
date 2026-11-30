"use client";

import * as React from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  BookOpen, Bookmark, Play, Pause, 
  Type, ArrowRight, ArrowLeft, Globe, List, ChevronDown
} from "lucide-react";
import { fetchSurahWithEditions, fetchAllSurahs, SurahDetail, SurahMeta } from "@/lib/quran-api";
import { AyahMarker, toArabicNumerals } from "@/components/AyahMarker";
import { SurahSelectorModal } from "@/components/SurahSelectorModal";

export default function QuranReaderPage() {
  const params = useParams();
  const router = useRouter();
  const surahId = parseInt(params?.surahId as string || "1");

  const [isLoading, setIsLoading] = React.useState(true);
  const [uthmaniData, setUthmaniData] = React.useState<SurahDetail | null>(null);
  const [translationData, setTranslationData] = React.useState<SurahDetail | null>(null);
  const [audioData, setAudioData] = React.useState<SurahDetail | null>(null);
  const [allSurahs, setAllSurahs] = React.useState<SurahMeta[]>([]);
  const [isSurahModalOpen, setIsSurahModalOpen] = React.useState(false);

  const [viewMode, setViewMode] = React.useState<"continuous" | "verse">("continuous");
  const [fontSize, setFontSize] = React.useState(32);
  const [showTranslation, setShowTranslation] = React.useState(true);
  const [bookmarkedVerse, setBookmarkedVerse] = React.useState<number | null>(null);
  
  // Audio Player State
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [currentAyahIndex, setCurrentAyahIndex] = React.useState<number>(0);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  React.useEffect(() => {
    let active = true;
    
    // Instead of calling setIsLoading synchronously, delay it so it's not during render cycle phase
    setTimeout(() => {
       if (active) setIsLoading(true);
    }, 0);

    fetchAllSurahs().then(surahs => {
      if (active) setAllSurahs(surahs);
    });

    fetchSurahWithEditions(surahId).then(data => {
      if (active) {
        setUthmaniData(data.uthmani);
        setTranslationData(data.translation);
        setAudioData(data.audio);
        setIsLoading(false);
      }
    });

    try {
      const savedBookmark = localStorage.getItem("quran_bookmark");
      if (savedBookmark) {
        const [savedSurahId, savedAyahId] = savedBookmark.split(":");
        if (parseInt(savedSurahId) === surahId) {
          setTimeout(() => {
            if (active) setBookmarkedVerse(parseInt(savedAyahId));
          }, 0);
        }
      }
    } catch {}

    return () => { active = false; };
  }, [surahId]);

  const handleBookmark = (ayahNumber: number) => {
    const isCurrentlyBookmarked = bookmarkedVerse === ayahNumber;
    const nextVal = isCurrentlyBookmarked ? null : ayahNumber;
    setBookmarkedVerse(nextVal);
    try {
      if (nextVal) {
        localStorage.setItem("quran_bookmark", `${surahId}:${nextVal}`);
      } else {
        localStorage.removeItem("quran_bookmark");
      }
    } catch {}
  };

  // Auto Play Next Ayah
  const playAyah = (index: number) => {
    if (!audioData || !audioData.ayahs[index]?.audio) return;
    setCurrentAyahIndex(index);
    if (audioRef.current) {
      audioRef.current.src = audioData.ayahs[index].audio as string;
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  };

  const togglePlay = () => {
    if (!audioRef.current || !audioData) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      if (!audioRef.current.src) {
        audioRef.current.src = audioData.ayahs[currentAyahIndex].audio as string;
      }
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  };

  const handleAudioEnded = () => {
    if (audioData && currentAyahIndex < audioData.ayahs.length - 1) {
      playAyah(currentAyahIndex + 1);
    } else {
      setIsPlaying(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-primary">
          <BookOpen className="w-10 h-10 animate-pulse" />
          <p className="font-heading font-bold text-lg animate-pulse">جاري تحميل السورة...</p>
        </div>
      </div>
    );
  }

  if (!uthmaniData) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-6">
        <p className="text-muted-foreground text-lg">حدث خطأ أثناء تحميل السورة.</p>
        <Link href="/quran" className="px-6 py-2 bg-primary text-primary-foreground rounded-full">العودة للفهرس</Link>
      </div>
    );
  }

  const bismillah = "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ";
  const needsBismillah = surahId !== 1 && surahId !== 9;

  // We must remove bismillah from the first verse if it's included, except in Al-Fatihah
  // Alquran.cloud usually includes bismillah in the first ayah's text except for Surah 1.
  const getAyahText = (text: string, numberInSurah: number) => {
    let clean = text.replace(/^\ufeff/, "").trim();
    if (numberInSurah === 1 && needsBismillah) {
      clean = clean.replace(/^(بِسْمِ\s+ٱللَّهِ\s+ٱلرَّحْمَٰنِ\s+ٱلرَّحِيمِ\s*|بِسْمِ\s+اللَّهِ\s+الرَّحْمَٰنِ\s+الرَّحِيمِ\s*)/u, "");
    }
    return clean;
  };

  return (
    <div className="min-h-screen bg-background relative selection:bg-accent/30 selection:text-foreground py-10 md:py-16">
      
      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        onEnded={handleAudioEnded}
      />

      <div className="container mx-auto px-4 sm:px-6 md:px-8 max-w-4xl relative z-10 space-y-8">
        
        {/* Navigation & Header */}
        <header className="flex flex-col items-center space-y-6 pb-6 border-b border-border-subtle">
          <div className="flex w-full items-center justify-between gap-2">
            <Link 
              href={surahId < 114 ? `/quran/${surahId + 1}` : "#"} 
              className={`flex items-center gap-1.5 text-xs sm:text-sm font-semibold transition-colors ${surahId < 114 ? "text-muted-foreground hover:text-primary" : "text-border cursor-not-allowed opacity-40"}`}
            >
              <ArrowRight className="w-4 h-4" />
              <span className="hidden sm:inline">السورة التالية</span>
            </Link>
            
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsSurahModalOpen(true)}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-surface-secondary text-foreground hover:bg-surface border border-border text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                title="فتح قائمة كل السور (114)"
              >
                <List className="w-4 h-4 text-accent" />
                <span>قائمة السور ({allSurahs.length || 114})</span>
              </button>

              <Link href="/quran" className="h-9 w-9 flex items-center justify-center rounded-xl bg-surface-secondary text-primary hover:bg-primary hover:text-primary-foreground transition-colors shadow-sm border border-border" title="العودة للفهرس الرئيسي">
                <BookOpen className="w-4 h-4" />
              </Link>
            </div>

            <Link 
              href={surahId > 1 ? `/quran/${surahId - 1}` : "#"} 
              className={`flex items-center gap-1.5 text-xs sm:text-sm font-semibold transition-colors ${surahId > 1 ? "text-muted-foreground hover:text-primary" : "text-border cursor-not-allowed opacity-40"}`}
            >
              <span className="hidden sm:inline">السورة السابقة</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="text-center space-y-2">
            <button
              type="button"
              onClick={() => setIsSurahModalOpen(true)}
              className="group inline-flex items-center justify-center gap-2.5 hover:opacity-90 transition-all cursor-pointer select-none"
              title="انقر لتغيير السورة"
            >
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary tracking-tight group-hover:text-primary-hover transition-colors">
                {uthmaniData.name}
              </h1>
              <ChevronDown className="w-6 h-6 text-accent group-hover:translate-y-0.5 transition-transform" />
            </button>
            <div className="flex items-center justify-center gap-2 text-sm text-secondary font-medium">
              <span>{uthmaniData.englishName}</span>
              <span className="text-accent">•</span>
              <span>{uthmaniData.revelationType === "Meccan" ? "مكية" : "مدنية"}</span>
              <span className="text-accent">•</span>
              <span>{toArabicNumerals(uthmaniData.numberOfAyahs)} آيات</span>
            </div>
          </div>
        </header>

        {/* Reader Controls Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 glass-card rounded-2xl shadow-subtle border border-border">
          
          <div className="flex flex-wrap items-center gap-2">
            {/* Quick Surah Select Dropdown */}
            {allSurahs.length > 0 && (
              <select
                value={surahId}
                onChange={(e) => router.push(`/quran/${e.target.value}`)}
                className="bg-surface-secondary border border-border text-foreground text-xs px-3 py-2 rounded-xl focus:outline-none focus:border-primary transition-all font-semibold cursor-pointer max-w-[160px] sm:max-w-[200px]"
                aria-label="الانتقال السريع إلى سورة"
              >
                {allSurahs.map((s) => (
                  <option key={s.number} value={s.number}>
                    {s.number}. {s.name} ({toArabicNumerals(s.numberOfAyahs)} آية)
                  </option>
                ))}
              </select>
            )}

            <div className="flex items-center gap-1 bg-surface-secondary p-1 rounded-xl">
              <button
                onClick={() => setViewMode("continuous")}
                className={`text-xs px-3.5 py-1.5 rounded-lg font-semibold transition-all ${
                  viewMode === "continuous" ? "bg-surface text-primary shadow-xs" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                المصحف
              </button>
              <button
                onClick={() => setViewMode("verse")}
                className={`text-xs px-3.5 py-1.5 rounded-lg font-semibold transition-all ${
                  viewMode === "verse" ? "bg-surface text-primary shadow-xs" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                آية بآية
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => setShowTranslation(!showTranslation)}
              className={`w-10 h-10 flex items-center justify-center rounded-xl transition-colors ${showTranslation ? "bg-accent/15 text-accent border border-accent/30" : "bg-surface-secondary text-muted-foreground hover:text-foreground"}`}
              title="إظهار / إخفاء الترجمة"
            >
              <Globe className="w-4 h-4" />
            </button>
            <div className="flex items-center bg-surface-secondary rounded-xl p-1 gap-1">
              <button 
                onClick={() => setFontSize(Math.max(22, fontSize - 4))}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:bg-surface hover:text-primary transition-colors"
                title="تصغير الخط"
              >
                <Type className="w-3 h-3" />
              </button>
              <div className="w-px h-4 bg-border/50" />
              <button 
                onClick={() => setFontSize(Math.min(64, fontSize + 4))}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:bg-surface hover:text-primary transition-colors"
                title="تكبير الخط"
              >
                <Type className="w-4 h-4" />
              </button>
            </div>
            
            <button
              onClick={togglePlay}
              className={`flex items-center gap-2 px-4 h-10 rounded-xl font-bold text-xs transition-all shadow-sm ${
                isPlaying ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"
              }`}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? "إيقاف" : "استماع للاستديو"}</span>
            </button>
          </div>
        </div>

        {/* Sacred Manuscript Reading Canvas */}
        <main className="quran-reading-surface relative">
          
          {needsBismillah && (
            <div className="text-center py-6 pb-8 border-b border-border-subtle mb-8">
              <p 
                className="font-quran text-foreground font-medium select-none tracking-wide"
                style={{ fontSize: `${Math.round(fontSize * 0.95)}px` }}
              >
                {bismillah}
              </p>
            </div>
          )}

          {/* VIEW MODE 1: CONTINUOUS MUSHAF FLOW */}
          {viewMode === "continuous" && (
            <div 
              className="font-quran text-foreground text-justify text-last-center selection:bg-accent/25"
              style={{ 
                fontSize: `${fontSize}px`,
                lineHeight: fontSize > 36 ? "2.6" : "2.45",
                wordSpacing: "0.08em",
              }}
            >
              {uthmaniData.ayahs.map((ayah, index) => {
                const isBookmarked = bookmarkedVerse === ayah.numberInSurah;
                const isPlayingThis = isPlaying && currentAyahIndex === index;

                return (
                  <React.Fragment key={ayah.numberInSurah}>
                    <span 
                      id={`ayah-${ayah.numberInSurah}`}
                      onClick={() => playAyah(index)}
                      className={`inline transition-colors rounded px-1 cursor-pointer hover:text-primary ${
                        isBookmarked ? "bg-accent/15 text-accent font-semibold" : ""
                      } ${isPlayingThis ? "text-primary bg-primary/10 font-semibold" : ""}`}
                      title={`الآية ${toArabicNumerals(ayah.numberInSurah)} - انقر للاستماع`}
                    >
                      {getAyahText(ayah.text, ayah.numberInSurah)}
                    </span>

                    <AyahMarker
                      number={ayah.numberInSurah}
                      isBookmarked={isBookmarked}
                      isPlaying={isPlayingThis}
                      onClick={() => handleBookmark(ayah.numberInSurah)}
                    />
                  </React.Fragment>
                );
              })}
            </div>
          )}

          {/* VIEW MODE 2: VERSE BY VERSE FLOW */}
          {viewMode === "verse" && (
            <div className="space-y-6">
              {uthmaniData.ayahs.map((ayah, index) => {
                const isBookmarked = bookmarkedVerse === ayah.numberInSurah;
                const isPlayingThis = isPlaying && currentAyahIndex === index;
                const translationText = translationData?.ayahs[index]?.text || "";

                return (
                  <div 
                    key={ayah.numberInSurah} 
                    id={`ayah-${ayah.numberInSurah}`}
                    className={`p-5 rounded-2xl border transition-colors ${
                      isPlayingThis ? "bg-primary/5 border-primary/30 shadow-subtle" : 
                      isBookmarked ? "bg-accent/5 border-accent/30" : "bg-transparent border-transparent hover:border-border"
                    }`}
                  >
                    {/* Verse Actions */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <AyahMarker
                          number={ayah.numberInSurah}
                          isBookmarked={isBookmarked}
                          isPlaying={isPlayingThis}
                          onClick={() => handleBookmark(ayah.numberInSurah)}
                        />
                        <button 
                          onClick={() => playAyah(index)}
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isPlayingThis ? "bg-primary text-primary-foreground" : "bg-surface-secondary text-primary hover:bg-primary/20"}`}
                        >
                          {isPlayingThis ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                      <button 
                        onClick={() => handleBookmark(ayah.numberInSurah)}
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isBookmarked ? "text-accent bg-accent/10" : "text-muted-foreground hover:text-accent hover:bg-surface-secondary"}`}
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Arabic Text with Madinah Ayah Marker */}
                    <div 
                      className="font-quran text-foreground leading-[2.45] text-justify mb-4"
                      style={{ fontSize: `${fontSize}px`, wordSpacing: "0.08em" }}
                    >
                      <span>{getAyahText(ayah.text, ayah.numberInSurah)}</span>
                      <AyahMarker
                        number={ayah.numberInSurah}
                        isBookmarked={isBookmarked}
                        isPlaying={isPlayingThis}
                        onClick={() => handleBookmark(ayah.numberInSurah)}
                      />
                    </div>

                    {/* English Translation */}
                    {showTranslation && (
                      <div className="pt-4 border-t border-border-subtle" dir="ltr">
                        <p className="text-secondary text-sm md:text-base leading-relaxed font-sans">
                          {translationText}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

        </main>

      </div>

      {/* Surah Quick Switcher Modal (114 Surahs) */}
      <SurahSelectorModal
        isOpen={isSurahModalOpen}
        onClose={() => setIsSurahModalOpen(false)}
        currentSurahId={surahId}
        surahs={allSurahs}
      />
    </div>
  );
}
