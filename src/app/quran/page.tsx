"use client";

import * as React from "react";
import Link from "next/link";
import { BookOpen, Search, History, Sparkles, Loader2, Play } from "lucide-react";
import { fetchAllSurahs, SurahMeta, searchQuran, SearchResult } from "@/lib/quran-api";
import { AyahMarker, toArabicNumerals } from "@/components/AyahMarker";

export default function QuranIndexPage() {
  const [surahs, setSurahs] = React.useState<SurahMeta[]>([]);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [lastRead, setLastRead] = React.useState<{ surah: number, name: string, ayah: number } | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  
  // Search State
  const [isSearching, setIsSearching] = React.useState(false);
  const [searchResults, setSearchResults] = React.useState<SearchResult | null>(null);

  React.useEffect(() => {
    let active = true;
    fetchAllSurahs().then(data => {
      if (active) {
        setSurahs(data);
        setIsLoading(false);
      }
    });

    try {
      const savedBookmark = localStorage.getItem("quran_bookmark");
      if (savedBookmark) {
        const [surahId, ayahId] = savedBookmark.split(":");
        // Delay setState to avoid cascading render linting issues
        setTimeout(() => {
           if (active) setLastRead({ surah: parseInt(surahId), name: "", ayah: parseInt(ayahId) });
        }, 0);
      }
    } catch {}

    return () => { active = false; };
  }, []);

  React.useEffect(() => {
    if (lastRead && !lastRead.name && surahs.length > 0) {
      const s = surahs.find(s => s.number === lastRead.surah);
      if (s) {
        setTimeout(() => {
          setLastRead(prev => prev ? { ...prev, name: s.name } : null);
        }, 0);
      }
    }
  }, [surahs, lastRead]);

  // Handle Search Input
  React.useEffect(() => {
    const handler = setTimeout(async () => {
      if (searchQuery.trim().length > 2) {
        setIsSearching(true);
        const results = await searchQuran(searchQuery.trim());
        setSearchResults(results);
        setIsSearching(false);
      } else {
        setSearchResults(null);
      }
    }, 500);

    return () => clearTimeout(handler);
  }, [searchQuery]);

  const filteredSurahs = surahs.filter(s => 
    s.name.includes(searchQuery) || 
    s.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.number.toString() === searchQuery
  );

  return (
    <div className="min-h-screen bg-background relative selection:bg-accent/30 selection:text-foreground py-12 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 max-w-6xl relative z-10 space-y-12">
        
        {/* Page Top Header */}
        <header className="text-center space-y-4 pb-8 border-b border-border-subtle relative">
          <div className="ambient-glow-circle -top-10 left-1/2 -translate-x-1/2 w-80 h-80 bg-primary/10" />
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold border border-primary/20 relative z-10 shadow-xs">
            <BookOpen className="w-4 h-4" />
            <span>المصحف الشريف كاملاً (114 سورة)</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground tracking-tight relative z-10">
            القرآن الكريم
          </h1>

          <p className="text-base md:text-xl text-secondary max-w-2xl mx-auto leading-relaxed relative z-10">
            تجربة قراءة واستماع احترافية بنقاء استديو، مع ترجمة وتفسير معتمد.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sidebar / Tools */}
          <div className="lg:col-span-4 space-y-6">
            {/* Search Bar */}
            <div className="glass-card rounded-2xl p-6 border border-border shadow-subtle">
              <h3 className="text-lg font-heading font-bold text-foreground mb-4 flex items-center gap-2">
                <Search className="w-5 h-5 text-primary" />
                بحث في السور والآيات
              </h3>
              <div className="relative">
                <input
                  type="text"
                  placeholder="ابحث باسم السورة أو بكلمة من آية..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-surface-secondary border border-border/80 text-foreground px-4 py-3 pr-10 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                />
                {isSearching ? (
                  <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary animate-spin" />
                ) : (
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                )}
              </div>
            </div>

            {/* Last Read Bookmark */}
            {lastRead && lastRead.name && (
              <div className="glass-card rounded-2xl p-6 border border-accent/40 shadow-glass relative overflow-hidden group">
                <div className="absolute -right-4 -top-4 w-20 h-20 bg-accent/10 rounded-full blur-xl group-hover:bg-accent/20 transition-all" />
                <h3 className="text-lg font-heading font-bold text-foreground mb-4 flex items-center gap-2 relative z-10">
                  <History className="w-5 h-5 text-accent" />
                  متابعة القراءة
                </h3>
                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <div className="font-heading font-bold text-xl text-primary mb-1">{lastRead.name}</div>
                    <div className="text-xs text-muted-foreground">الآية رقم {lastRead.ayah}</div>
                  </div>
                  <Link 
                    href={`/quran/${lastRead.surah}#ayah-${lastRead.ayah}`}
                    className="h-10 px-4 bg-accent/10 text-accent hover:bg-accent hover:text-accent-foreground rounded-xl flex items-center justify-center font-semibold text-sm transition-colors border border-accent/20"
                  >
                    استكمال
                  </Link>
                </div>
              </div>
            )}

            {/* Features Highlight */}
            <div className="glass-card rounded-2xl p-6 border border-border shadow-subtle">
              <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                مميزات الاستديو
              </h3>
              <ul className="space-y-3 text-xs text-muted-foreground">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1 shrink-0" />
                  <span>القرآن كاملاً بالرسم العثماني الدقيق</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1 shrink-0" />
                  <span>تلاوات صوتية نقية لجميع السور</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1 shrink-0" />
                  <span>ترجمة إنجليزية متزامنة (English Translation)</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1 shrink-0" />
                  <span>حفظ آيات مفضلة والانتقال السلس</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Surah Grid & Search Results */}
          <div className="lg:col-span-8">
            {searchResults ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <h3 className="font-heading font-bold text-lg text-foreground">
                    نتائج البحث في الآيات
                  </h3>
                  <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-bold">
                    {searchResults.count} نتيجة
                  </span>
                </div>
                {searchResults.matches.length > 0 ? (
                  <div className="space-y-4">
                    {searchResults.matches.map((match) => (
                      <Link 
                        key={`${match.surah?.number}-${match.numberInSurah}`}
                        href={`/quran/${match.surah?.number}#ayah-${match.numberInSurah}`}
                        className="block glass-card rounded-2xl p-5 border border-border hover:border-primary/50 transition-all group"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-accent bg-accent/10 px-2.5 py-1 rounded-lg border border-accent/20">
                              {match.surah?.name}
                            </span>
                            <span className="text-xs text-muted-foreground font-medium">الآية {toArabicNumerals(match.numberInSurah)}</span>
                          </div>
                          <Play className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                        <p className="font-quran text-foreground leading-[2.4] text-lg md:text-xl text-justify">
                          <span>{match.text.replace(/^\ufeff/, "").trim()}</span>
                          <AyahMarker number={match.numberInSurah} />
                        </p>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-10 text-muted-foreground">
                    <p>لم يتم العثور على آيات مطابقة لكلمة &quot;{searchQuery}&quot;</p>
                  </div>
                )}
              </div>
            ) : isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="h-24 rounded-2xl bg-surface-secondary/50 animate-pulse border border-border/50" />
                ))}
              </div>
            ) : filteredSurahs.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredSurahs.map((surah) => (
                  <Link 
                    key={surah.number} 
                    href={`/quran/${surah.number}`}
                    className="glass-card rounded-2xl p-4 md:p-5 border border-border hover:border-primary/50 transition-all duration-300 flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-surface-secondary flex items-center justify-center text-primary font-bold font-mono text-sm border border-border/80 group-hover:bg-primary group-hover:text-primary-foreground transition-colors shadow-xs">
                        {toArabicNumerals(surah.number)}
                      </div>
                      <div>
                        <h4 className="font-heading font-bold text-base md:text-lg text-foreground group-hover:text-primary transition-colors">
                          {surah.name}
                        </h4>
                        <div className="text-[11px] text-muted-foreground mt-0.5 font-medium tracking-wide">
                          {surah.englishName} • {surah.revelationType === "Meccan" ? "مكية" : "مدنية"}
                        </div>
                      </div>
                    </div>
                    <div className="text-[10px] md:text-xs font-semibold text-secondary bg-surface-secondary px-2.5 py-1 rounded-md border border-border/60">
                      {toArabicNumerals(surah.numberOfAyahs)} آية
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-muted-foreground glass-card rounded-2xl border border-border">
                <Search className="w-8 h-8 mx-auto mb-3 opacity-50" />
                <p>لم يتم العثور على سور مطابقة للبحث.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
