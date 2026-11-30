"use client";

import * as React from "react";
import { X, Sparkles } from "lucide-react";

export interface VideoInfo {
  type: "youtube" | "direct" | "vimeo" | "unknown";
  isReel: boolean;
  embedUrl?: string;
  src?: string;
}

export function extractYouTubeId(url?: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  const shortsMatch = trimmed.match(/(?:youtube\.com\/shorts\/)([\w-]+)/i);
  if (shortsMatch) return shortsMatch[1];
  const ytMatch = trimmed.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]+)/i);
  if (ytMatch) return ytMatch[1];
  return null;
}

export function computeThumbnail(url?: string, customThumbnail?: string): string {
  if (customThumbnail && customThumbnail.trim()) {
    return customThumbnail.trim();
  }
  const ytId = extractYouTubeId(url);
  if (ytId) {
    return `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
  }
  return "";
}

export function parseVideoUrl(url: string, categoryHint?: string): VideoInfo {
  if (!url) return { type: "unknown", isReel: false };
  const trimmed = url.trim();
  const isCategoryReel = categoryHint === "reels" || categoryHint === "shorts";

  // 1. YouTube Shorts (e.g. https://www.youtube.com/shorts/abc123XYZ)
  const shortsMatch = trimmed.match(/(?:youtube\.com\/shorts\/)([\w-]+)/i);
  if (shortsMatch) {
    return {
      type: "youtube",
      isReel: true,
      embedUrl: `https://www.youtube.com/embed/${shortsMatch[1]}?autoplay=1&rel=0&loop=1`,
    };
  }

  // 2. Standard YouTube (e.g. https://www.youtube.com/watch?v=abc or https://youtu.be/abc)
  const ytMatch = trimmed.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]+)/i);
  if (ytMatch) {
    return {
      type: "youtube",
      isReel: isCategoryReel,
      embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
    };
  }

  // 3. Vimeo
  const vimeoMatch = trimmed.match(/vimeo\.com\/(\d+)/i);
  if (vimeoMatch) {
    return {
      type: "vimeo",
      isReel: isCategoryReel,
      embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  // 4. Direct video asset (.mp4, .webm, /videos/..., or direct media URL)
  return {
    type: "direct",
    isReel: isCategoryReel || trimmed.toLowerCase().includes("reel") || trimmed.toLowerCase().includes("short"),
    src: trimmed,
  };
}

interface StudioVideoPlayerProps {
  url: string;
  title?: string;
  category?: string;
  isReel?: boolean;
  autoPlay?: boolean;
  className?: string;
}

export function StudioVideoPlayer({
  url,
  title,
  category,
  isReel: forceIsReel,
  autoPlay = true,
  className = "",
}: StudioVideoPlayerProps) {
  const videoInfo = React.useMemo(() => parseVideoUrl(url, category), [url, category]);
  const isVertical = forceIsReel !== undefined ? forceIsReel : videoInfo.isReel;

  // Render YouTube or Vimeo iframe
  if (videoInfo.type === "youtube" || videoInfo.type === "vimeo") {
    return (
      <div className={`relative w-full flex items-center justify-center ${className}`}>
        {isVertical ? (
          // Vertical 9:16 Reel format with sleek smartphone frame styling
          <div className="relative w-full max-w-[340px] aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800 bg-black">
            <iframe
              src={videoInfo.embedUrl}
              title={title || "فيديو ريلز قرآني"}
              className="w-full h-full object-cover"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        ) : (
          // Standard 16:9 Landscape format
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-border/80 bg-black">
            <iframe
              src={videoInfo.embedUrl}
              title={title || "فيديو استديو مجد"}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        )}
      </div>
    );
  }

  // Render Direct Video Asset (MP4 / WebM / Local File)
  return (
    <div className={`relative w-full flex items-center justify-center ${className}`}>
      {isVertical ? (
        // Vertical 9:16 Reel format
        <div className="relative w-full max-w-[340px] aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800 bg-black">
          <video
            src={videoInfo.src}
            controls
            playsInline
            autoPlay={autoPlay}
            loop
            preload="metadata"
            className="w-full h-full object-cover"
          >
            متصفحك لا يدعم تشغيل ملف الفيديو المباشر.
          </video>
        </div>
      ) : (
        // Standard 16:9 Landscape format
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-border/80 bg-black">
          <video
            src={videoInfo.src}
            controls
            playsInline
            autoPlay={autoPlay}
            preload="metadata"
            className="w-full h-full object-contain"
          >
            متصفحك لا يدعم تشغيل ملف الفيديو المباشر.
          </video>
        </div>
      )}
    </div>
  );
}

// ================= MODAL / LIGHTBOX CINEMA PLAYER ================= //

interface StudioVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  video: {
    title: string;
    url: string;
    category?: string;
    desc?: string;
    duration?: string;
  } | null;
}

export function StudioVideoModal({ isOpen, onClose, video }: StudioVideoModalProps) {
  // Close on ESC key
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !video) return null;

  const isReel = video.category === "reels" || video.url.includes("/shorts/") || video.url.toLowerCase().includes("reel");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Click backdrop to close */}
      <div className="absolute inset-0 z-0" onClick={onClose} />

      {/* Modal Container */}
      <div 
        role="dialog"
        aria-modal="true"
        aria-label={video.title}
        className={`relative z-10 w-full glass-card border border-border/80 shadow-2xl rounded-3xl overflow-hidden flex flex-col bg-slate-950 text-slate-100 ${
          isReel ? "max-w-md" : "max-w-4xl"
        }`}
      >
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="space-y-0.5 overflow-hidden">
            <div className="flex items-center gap-2">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/20 text-primary font-bold inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                {isReel ? "ريلز وشورتس عمودي" : "سينما استديو مجد"}
              </span>
              {video.duration && (
                <span className="text-xs text-slate-400 font-mono" dir="ltr">
                  {video.duration}
                </span>
              )}
            </div>
            <h3 className="font-heading font-bold text-base sm:text-lg text-white truncate">
              {video.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            aria-label="إغلاق المشغل"
            className="h-9 w-9 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center shrink-0 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player Core */}
        <div className="p-2 sm:p-4 bg-black flex items-center justify-center">
          <StudioVideoPlayer
            url={video.url}
            title={video.title}
            category={video.category}
            isReel={isReel}
            autoPlay={true}
          />
        </div>

        {/* Footer / Description if available */}
        {video.desc && (
          <div className="p-4 bg-slate-900/60 border-t border-slate-800/80 text-xs text-slate-300 leading-relaxed">
            {video.desc}
          </div>
        )}
      </div>

    </div>
  );
}
