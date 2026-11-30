"use client";

import * as React from "react";
import Link from "next/link";
import { Search, X, Check, BookOpen, Layers } from "lucide-react";
import { SurahMeta } from "@/lib/quran-api";
import { toArabicNumerals } from "@/components/AyahMarker";

interface SurahSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSurahId: number;
  surahs: SurahMeta[];
}

export function SurahSelectorModal({
  isOpen,
  onClose,
  currentSurahId,
  surahs,
}: SurahSelectorModalProps) {
  const [search, setSearch] = React.useState("");
  const [filter, setFilter] = React.useState<"all" | "Meccan" | "Medinan">("all");
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  // Focus input on open & listen to Escape key
  React.useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredSurahs = surahs.filter((s) => {
    const matchesFilter =
      filter === "all" ? true : s.revelationType === filter;
    const q = search.trim().toLowerCase();
    if (!q) return matchesFilter;
    const matchesQuery =
      s.name.includes(q) ||
      s.englishName.toLowerCase().includes(q) ||
      s.number.toString() === q;
    return matchesFilter && matchesQuery;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-background/80 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
      />

      {/* Modal Dialog */}
      <div
        className="relative z-10 w-full max-w-3xl max-h-[85vh] flex flex-col rounded-3xl glass-card border border-border shadow-elevated overflow-hidden animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-label="قائمة سور القرآن الكريم"
      >
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-border flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-lg text-foreground">
                فهرس سور القرآن الكريم
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                اختر أي سورة من الـ 114 سورة للانتقال السريع
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-surface-secondary text-muted-foreground hover:text-foreground hover:bg-surface flex items-center justify-center transition-colors border border-border/80"
            title="إغلاق"
            aria-label="إغلاق"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="p-4 sm:p-5 border-b border-border/70 space-y-3 bg-surface/40">
          <div className="relative">
            <input
              ref={inputRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث باسم السورة (مثلاً: الكهف، البقرة) أو رقمها..."
              className="w-full bg-surface-secondary border border-border text-foreground text-sm px-4 py-2.5 pr-10 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
            />
            <Search className="w-4 h-4 text-muted-foreground absolute right-3.5 top-1/2 -translate-y-1/2" />
          </div>

          {/* Quick Filter Tabs */}
          <div className="flex items-center gap-2">
            {[
              { id: "all" as const, label: "جميع السور (114)" },
              { id: "Meccan" as const, label: "مكية (86)" },
              { id: "Medinan" as const, label: "مدنية (28)" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-all border ${
                  filter === tab.id
                    ? "bg-primary text-primary-foreground border-primary shadow-xs"
                    : "bg-surface-secondary text-muted-foreground hover:text-foreground border-border/60"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Surahs Grid */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 no-scrollbar">
          {filteredSurahs.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {filteredSurahs.map((surah) => {
                const isCurrent = surah.number === currentSurahId;
                return (
                  <Link
                    key={surah.number}
                    href={`/quran/${surah.number}`}
                    onClick={onClose}
                    className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between group ${
                      isCurrent
                        ? "bg-primary/10 border-primary shadow-xs text-primary"
                        : "bg-surface/50 border-border/80 hover:border-primary/50 hover:bg-surface text-foreground"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 font-mono transition-colors ${
                          isCurrent
                            ? "bg-primary text-primary-foreground"
                            : "bg-surface-secondary text-muted-foreground group-hover:text-primary group-hover:bg-primary/10 border border-border/60"
                        }`}
                      >
                        {surah.number}
                      </div>
                      <div className="truncate">
                        <div className="font-heading font-bold text-sm truncate">
                          {surah.name}
                        </div>
                        <div className="text-[10px] text-muted-foreground mt-0.5">
                          {surah.revelationType === "Meccan" ? "مكية" : "مدنية"} •{" "}
                          {toArabicNumerals(surah.numberOfAyahs)} آية
                        </div>
                      </div>
                    </div>

                    {isCurrent && (
                      <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16 text-muted-foreground">
              <Layers className="w-8 h-8 mx-auto mb-2 opacity-40" />
              <p className="text-sm">لم يتم العثور على أي سورة مطابقة للبحث</p>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 sm:p-4 border-t border-border/70 bg-surface/30 flex items-center justify-between text-[11px] text-muted-foreground px-6">
          <span>اضغط ESC للإغلاق</span>
          <span>السورة المحددة حالياً: رقم {currentSurahId}</span>
        </div>
      </div>
    </div>
  );
}
