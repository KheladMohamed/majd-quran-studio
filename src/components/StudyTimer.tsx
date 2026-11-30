"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw, Volume2, VolumeX, Sparkles, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const PRESETS = [5, 10, 15, 25, 30, 45, 60];

// Play peaceful acoustic completion chime using Web Audio API
function playCompletionChime() {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    // Create a series of harmonious bells (528Hz Solfeggio / meditative tone)
    const notes = [528, 660, 792];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.15);

      gain.gain.setValueAtTime(0, ctx.currentTime + idx * 0.15);
      gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + idx * 0.15 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.15 + 2.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime + idx * 0.15);
      osc.stop(ctx.currentTime + idx * 0.15 + 2.5);
    });
  } catch {
    // Graceful fallback if audio context fails
  }
}

export function StudyTimer() {
  const [duration, setDuration] = React.useState(25 * 60); // in seconds
  const [timeLeft, setTimeLeft] = React.useState(25 * 60);
  const [isRunning, setIsRunning] = React.useState(false);
  const [soundEnabled, setSoundEnabled] = React.useState(true);
  const [isCompleted, setIsCompleted] = React.useState(false);

  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsCompleted(true);
            if (soundEnabled) {
              playCompletionChime();
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, soundEnabled]);

  const handleStart = () => {
    setIsCompleted(false);
    setIsRunning(true);
  };

  const handlePause = () => setIsRunning(false);

  const handleReset = () => {
    setIsRunning(false);
    setIsCompleted(false);
    setTimeLeft(duration);
  };
  
  const handlePreset = (mins: number) => {
    setIsRunning(false);
    setIsCompleted(false);
    setDuration(mins * 60);
    setTimeLeft(mins * 60);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const progress = ((duration - timeLeft) / duration) * 100;
  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="w-full max-w-md mx-auto glass-card rounded-3xl p-8 border border-border/80 shadow-elevated relative overflow-hidden text-center">
      
      {/* Ambient background glow */}
      <div className="ambient-glow-circle top-0 right-0 w-48 h-48 bg-primary/10" />
      <div className="ambient-glow-circle bottom-0 left-0 w-48 h-48 bg-accent/10" />

      {/* Top Header */}
      <div className="flex justify-between items-center mb-8 relative z-10">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Sparkles className="h-4 w-4" />
          </div>
          <h3 className="font-heading font-bold text-lg text-foreground">
            جلسة التركيز والورد
          </h3>
        </div>

        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="rounded-xl text-muted-foreground hover:text-foreground h-9 w-9"
          title={soundEnabled ? "كتم التنبيه الصوتي" : "تفعيل التنبيه الصوتي الهادئ"}
        >
          {soundEnabled ? (
            <Volume2 className="h-4 w-4 text-primary" />
          ) : (
            <VolumeX className="h-4 w-4 text-muted-foreground" />
          )}
        </Button>
      </div>

      {/* Minimalist Apple Circular Timer Display */}
      <div className="relative flex justify-center items-center my-6 relative z-10">
        <svg className="w-72 h-72 transform -rotate-90">
          {/* Background track circle */}
          <circle
            cx="144"
            cy="144"
            r={radius}
            stroke="currentColor"
            strokeWidth="6"
            fill="transparent"
            className="text-surface-secondary/70"
          />
          {/* Animated active progress circle */}
          <circle
            cx="144"
            cy="144"
            r={radius}
            stroke="currentColor"
            strokeWidth="7"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="text-primary transition-all duration-1000 ease-linear"
          />
        </svg>

        {/* Center time & status */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {isCompleted ? (
            <div className="flex flex-col items-center gap-2 animate-in fade-in zoom-in duration-300">
              <CheckCircle2 className="h-10 w-10 text-accent animate-bounce" />
              <span className="text-xl font-heading font-bold text-foreground">
                اكتملت الجلسة بحمد الله
              </span>
              <span className="text-xs text-muted-foreground">تقبّل الله طاعتك</span>
            </div>
          ) : (
            <>
              <span className="text-6xl font-bold font-mono tracking-wider text-foreground tabular-nums select-none" dir="ltr">
                {formatTime(timeLeft)}
              </span>
              <span className="text-xs text-muted-foreground mt-2 font-medium">
                {isRunning ? "جلسة تلاوة جارية..." : "في انتظار البدء"}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Timer Controls */}
      <div className="flex justify-center items-center gap-4 mb-8 relative z-10">
        {isRunning ? (
          <Button size="lg" className="h-13 px-8 rounded-full shadow-md gap-2" onClick={handlePause}>
            <Pause className="h-5 w-5" />
            <span>إيقاف مؤقت</span>
          </Button>
        ) : (
          <Button size="lg" className="h-13 px-8 rounded-full shadow-md gap-2" onClick={handleStart}>
            <Play className="h-5 w-5 ms-0.5" />
            <span>{timeLeft < duration ? "استئناف" : "ابدأ الجلسة"}</span>
          </Button>
        )}

        <Button
          size="lg"
          variant="outline"
          className="h-13 w-13 rounded-full p-0 border-border/80"
          onClick={handleReset}
          title="إعادة ضبط المؤقت"
          aria-label="إعادة ضبط"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>

      {/* Preset Duration Buttons */}
      <div className="relative z-10 pt-4 border-t border-border/50">
        <p className="text-xs text-muted-foreground mb-3 font-medium">
          اختر مدة الجلسة (بالدقائق)
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => handlePreset(preset)}
              className={cn(
                "h-8 px-3 rounded-full text-xs font-mono font-medium transition-all duration-200 select-none border",
                duration === preset * 60
                  ? "bg-primary text-primary-foreground border-primary shadow-xs"
                  : "bg-surface-secondary/50 text-muted-foreground hover:text-foreground hover:bg-surface-secondary border-border/60"
              )}
            >
              {preset} د
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
