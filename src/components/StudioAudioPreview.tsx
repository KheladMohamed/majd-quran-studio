"use client";

import * as React from "react";
import { Play, Pause, Volume2, VolumeX, Sparkles, Sliders, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AudioTrack {
  id: string;
  title: string;
  reciter: string;
  surah: string;
  duration: number; // in seconds
  description: string;
}

const SAMPLE_TRACKS: AudioTrack[] = [
  {
    id: "surah-rahman",
    title: "سورة الرحمن - تلاوة خاشعة",
    reciter: "قارئ معتمد",
    surah: "الرحمن",
    duration: 78,
    description: "معالجة كاملة: مكس، ضبط الصدى القرآني الموزون، وماسترينج احترافي.",
  },
  {
    id: "cleanup-sample",
    title: "تنقية تسجيل مسجدي - سورة مريم",
    reciter: "تسجيل ميداني",
    surah: "مريم",
    duration: 54,
    description: "إزالة الضوضاء المحيطة والصدى غير المنتظم وإبراز طبقات الصوت.",
  },
  {
    id: "reels-mastering",
    title: "ريلز منصات التواصل - سورة الفجر",
    reciter: "قارئ شاب",
    surah: "الفجر",
    duration: 45,
    description: "ماسترينج ديناميكي مخصص لإنستغرام وتيك توك مع استقرار النطاق الصوتي.",
  },
];

// Precomputed static integer heights for resting state to guarantee zero SSR/Client hydration diff
const STATIC_BAR_HEIGHTS = [
  55, 68, 82, 91, 95, 92, 83, 69, 53, 38,
  27, 21, 22, 29, 41, 56, 72, 85, 94, 94,
  87, 74, 59, 43, 30, 22, 20, 25, 36, 50,
  66, 80, 90, 95, 91, 80, 66, 50, 36, 26,
  21, 23
];

export function StudioAudioPreview() {
  const [tracks, setTracks] = React.useState<AudioTrack[]>(SAMPLE_TRACKS);
  const [selectedTrack, setSelectedTrack] = React.useState<AudioTrack>(SAMPLE_TRACKS[0]);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(0);
  const [isMuted, setIsMuted] = React.useState(false);
  const [mode, setMode] = React.useState<"mastered" | "raw">("mastered");

  React.useEffect(() => {
    fetch("/api/media?type=sound")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          const mapped: AudioTrack[] = data.data.map((m: {
            id: string;
            title: string;
            reciter?: string;
            surah?: string;
            duration?: string;
            description?: string;
          }) => ({
            id: m.id,
            title: m.title,
            reciter: m.reciter || "قارئ معتمد",
            surah: m.surah || "تلاوة",
            duration: parseInt(m.duration || "60", 10) || 60,
            description: m.description || "",
          }));
          setTracks(mapped);
          setSelectedTrack(mapped[0]);
        }
      })
      .catch(() => {});
  }, []);

  // Web Audio Context and Nodes in refs to avoid React state mutation issues
  const audioContextRef = React.useRef<AudioContext | null>(null);
  const audioNodesRef = React.useRef<{
    oscillator?: OscillatorNode;
    gainNode?: GainNode;
    filterNode?: BiquadFilterNode;
  }>({});

  // Initialize Web Audio on user interaction
  const startAudioEngine = React.useCallback(() => {
    if (typeof window === "undefined") return;

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioContextRef.current || audioContextRef.current.state === "closed") {
        audioContextRef.current = new AudioCtx();
      }
      const ctx = audioContextRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      // Create gentle atmospheric harmonic tone for authentic preview experience
      if (!audioNodesRef.current.oscillator) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = "sine";
        // Root harmonic frequency (warm spiritual drone / acoustic resonance)
        osc.frequency.setValueAtTime(146.83, ctx.currentTime); // D3 chord harmonic

        if (mode === "mastered") {
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(1800, ctx.currentTime);
          filter.Q.setValueAtTime(1.5, ctx.currentTime);
          gain.gain.setValueAtTime(isMuted ? 0 : 0.05, ctx.currentTime);
        } else {
          filter.type = "bandpass";
          filter.frequency.setValueAtTime(900, ctx.currentTime);
          filter.Q.setValueAtTime(0.7, ctx.currentTime);
          gain.gain.setValueAtTime(isMuted ? 0 : 0.03, ctx.currentTime);
        }

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start();

        audioNodesRef.current = { oscillator: osc, gainNode: gain, filterNode: filter };
      } else {
        const gain = audioNodesRef.current.gainNode;
        if (gain) {
          gain.gain.cancelScheduledValues(ctx.currentTime);
          gain.gain.setValueAtTime(isMuted ? 0 : mode === "mastered" ? 0.05 : 0.03, ctx.currentTime);
        }
      }
    } catch {
      // Graceful fallback if Web Audio is unsupported
    }
  }, [mode, isMuted]);

  const stopAudioEngine = React.useCallback(() => {
    try {
      const ctx = audioContextRef.current;
      if (audioNodesRef.current.gainNode && ctx) {
        audioNodesRef.current.gainNode.gain.setValueAtTime(0, ctx.currentTime);
      }
      if (audioNodesRef.current.oscillator) {
        audioNodesRef.current.oscillator.stop();
        audioNodesRef.current.oscillator.disconnect();
        audioNodesRef.current.oscillator = undefined;
      }
    } catch {
      // ignore
    }
  }, []);

  // Handle Play/Pause
  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      stopAudioEngine();
    } else {
      setIsPlaying(true);
      startAudioEngine();
    }
  };

  // Playback timer ticker
  React.useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= selectedTrack.duration) {
            setIsPlaying(false);
            stopAudioEngine();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, selectedTrack.duration, stopAudioEngine]);

  // Handle Track Selection
  const selectTrack = (track: AudioTrack) => {
    setSelectedTrack(track);
    setCurrentTime(0);
    if (isPlaying) {
      startAudioEngine();
    }
  };

  // Update filter parameters when switching Mastered vs Raw mode
  React.useEffect(() => {
    const ctx = audioContextRef.current;
    if (audioNodesRef.current.filterNode && audioNodesRef.current.gainNode && ctx) {
      const now = ctx.currentTime;
      const filter = audioNodesRef.current.filterNode;
      const gain = audioNodesRef.current.gainNode;

      if (mode === "mastered") {
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(1800, now);
        filter.Q.setValueAtTime(1.5, now);
        gain.gain.setValueAtTime(isMuted ? 0 : 0.05, now);
      } else {
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(900, now);
        filter.Q.setValueAtTime(0.7, now);
        gain.gain.setValueAtTime(isMuted ? 0 : 0.03, now);
      }
    }
  }, [mode, isMuted]);

  // Clean up audio on unmount
  React.useEffect(() => {
    return () => {
      stopAudioEngine();
      if (audioContextRef.current && audioContextRef.current.state !== "closed") {
        audioContextRef.current.close().catch(() => {});
      }
    };
  }, [stopAudioEngine]);

  const formatSeconds = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const progressPercent = (currentTime / selectedTrack.duration) * 100;

  return (
    <div className="w-full max-w-4xl mx-auto glass-card rounded-3xl p-6 md:p-8 relative overflow-hidden border border-accent/30 shadow-elevated">
      {/* Ambient background light inside card */}
      <div className="ambient-glow-circle top-0 right-1/4 w-72 h-72 bg-accent/15" />
      <div className="ambient-glow-circle bottom-0 left-1/4 w-72 h-72 bg-primary/20" />

      {/* Header bar of the player */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border/60">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0 border border-accent/30 shadow-xs">
            <Sliders className="h-5 w-5" />
          </div>
          <div className="text-start">
            <div className="flex items-center gap-2">
              <h3 className="font-heading font-bold text-lg text-foreground">
                معاينة هندسية تفاعلية
              </h3>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-accent bg-accent/15 px-2.5 py-0.5 rounded-full border border-accent/30 shadow-xs">
                <Sparkles className="w-3 h-3" />
                32-Bit Float
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              قارن بين نقاء ماسترينج استديو مجد الفاخر والتسجيل الخام
            </p>
          </div>
        </div>

        {/* Mastered vs Raw Toggle Switch (Apple-style segmented control) */}
        <div className="inline-flex items-center p-1 rounded-xl bg-surface-secondary/80 dark:bg-surface-secondary/40 border border-border/80">
          <button
            type="button"
            onClick={() => setMode("mastered")}
            className={cn(
              "flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 select-none",
              mode === "mastered"
                ? "bg-surface shadow-xs text-accent font-bold dark:bg-surface-elevated border border-accent/30"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Check className={cn("w-3.5 h-3.5", mode === "mastered" ? "opacity-100 text-accent" : "opacity-0")} />
            <span>بعد المعالجة (استديو مجد)</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("raw")}
            className={cn(
              "flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 select-none",
              mode === "raw"
                ? "bg-surface shadow-xs text-primary font-bold dark:bg-surface-elevated border border-border"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Check className={cn("w-3.5 h-3.5", mode === "raw" ? "opacity-100 text-accent" : "opacity-0")} />
            <span>قبل المعالجة (خام)</span>
          </button>
        </div>
      </div>

      {/* Track Selection Pills */}
      <div className="relative z-10 py-5 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {tracks.map((t) => {
          const isSelected = t.id === selectedTrack.id;
          return (
            <button
              key={t.id}
              onClick={() => selectTrack(t)}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-medium transition-all shrink-0 border select-none text-start",
                isSelected
                  ? "bg-primary text-primary-foreground border-accent/60 shadow-sm"
                  : "bg-surface/60 hover:bg-surface border-border/60 text-muted-foreground hover:text-foreground"
              )}
            >
              <div className="font-semibold">{t.title}</div>
              <div className={cn("text-[10px] mt-0.5", isSelected ? "text-accent" : "text-muted-foreground")}>
                {t.reciter}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Track Info & Audio Waveform Visualization */}
      <div className="relative z-10 bg-surface/60 dark:bg-surface/30 rounded-2xl p-5 border border-border/70 my-2 shadow-subtle">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <div className="text-start">
            <h4 className="font-heading font-bold text-base text-foreground">
              {selectedTrack.title}
            </h4>
            <p className="text-xs text-muted-foreground mt-0.5">
              {selectedTrack.description}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0 text-xs text-accent font-mono font-bold">
            <span>{formatSeconds(currentTime)}</span>
            <span>/</span>
            <span>{formatSeconds(selectedTrack.duration)}</span>
          </div>
        </div>

        {/* Animated Soundwave Frequency Bars (Apple Audio style) */}
        <div className="h-20 flex items-center justify-between gap-1 px-1 my-3 overflow-hidden">
          {STATIC_BAR_HEIGHTS.map((baseHeight, i) => {
            const barProgress = Math.round((i / 42) * 100);
            const isPlayed = barProgress <= Math.round(progressPercent);
            const activeWave = isPlaying
              ? Math.round(Math.min(Math.max(Math.abs(Math.sin((i + currentTime * 2) * 0.35)) * 40 + 20, 15), 95))
              : baseHeight;

            return (
              <div
                key={i}
                className="flex-1 flex items-center justify-center h-full cursor-pointer group"
                onClick={() => {
                  const targetTime = Math.floor((i / 42) * selectedTrack.duration);
                  setCurrentTime(targetTime);
                }}
              >
                <div
                  className={cn(
                    "w-full max-w-[5px] rounded-full transition-all duration-150",
                    isPlayed
                      ? mode === "mastered"
                        ? "bg-accent group-hover:bg-accent-hover shadow-xs shadow-accent/40"
                        : "bg-emerald-600/70 group-hover:bg-emerald-500"
                      : "bg-border/60 group-hover:bg-border"
                  )}
                  style={{
                    height: `${activeWave}%`,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Scrubber Progress Bar */}
        <div
          className="relative h-1.5 w-full bg-surface-secondary rounded-full cursor-pointer overflow-hidden group"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            // RTL handling for mouse click position
            const clickX = rect.right - e.clientX;
            const ratio = Math.max(0, Math.min(1, clickX / rect.width));
            setCurrentTime(Math.floor(ratio * selectedTrack.duration));
          }}
        >
          <div
            className={cn(
              "h-full rounded-full transition-all duration-300",
              mode === "mastered" ? "bg-accent shadow-xs shadow-accent/50" : "bg-muted-foreground"
            )}
            style={{ width: `${Math.round(progressPercent)}%` }}
          />
        </div>
      </div>

      {/* Bottom Controls Bar */}
      <div className="relative z-10 flex items-center justify-between pt-4">
        <div className="flex items-center gap-3">
          <Button
            size="lg"
            onClick={togglePlay}
            className="rounded-full h-12 w-12 p-0 shadow-gold shrink-0 bg-gold-gradient text-midnight hover:scale-105 transition-transform"
            aria-label={isPlaying ? "إيقاف مؤقت للتلاوة" : "تشغيل المعاينة الصوتية"}
          >
            {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ms-0.5" />}
          </Button>

          <div className="text-xs text-start">
            <span className="font-semibold text-foreground block">
              {isPlaying ? "جاري الاستماع الآن..." : "اضغط للاستماع إلى النقاء"}
            </span>
            <span className="text-muted-foreground text-[11px]">
              {mode === "mastered" ? "مؤثرات التلاوة: مفعلة بجودة الاستديو" : "تسجيل الميكروفون المباشر: بدون تنقية"}
            </span>
          </div>
        </div>

        {/* Volume / Mute Button */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMuted(!isMuted)}
            className="rounded-xl h-9 w-9 text-muted-foreground hover:text-foreground"
            aria-label={isMuted ? "إلغاء كتم الصوت" : "كتم الصوت"}
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </Button>
        </div>
      </div>
    </div>
  );
}
