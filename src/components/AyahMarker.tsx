"use client";

import * as React from "react";

// Convert standard numbers to Eastern Arabic-Indic numerals as in Madinah Mushaf
export function toArabicNumerals(num: number): string {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return num.toString().replace(/\d/g, (d) => arabicDigits[parseInt(d, 10)]);
}

interface AyahMarkerProps {
  number: number;
  isBookmarked?: boolean;
  isPlaying?: boolean;
  onClick?: () => void;
  className?: string;
}

export function AyahMarker({
  number,
  isBookmarked = false,
  isPlaying = false,
  onClick,
  className = "",
}: AyahMarkerProps) {
  const arabicNum = toArabicNumerals(number);

  return (
    <button
      type="button"
      onClick={onClick}
      title={`الآية ${arabicNum} (انقر للحفظ في المفضلة)`}
      aria-label={`آية ${arabicNum}`}
      className={`ayah-marker group relative inline-flex items-center justify-center align-middle mx-1.5 cursor-pointer transition-transform duration-200 hover:scale-110 select-none ${className}`}
      style={{
        width: "1.45em",
        height: "1.45em",
        fontSize: "inherit",
      }}
    >
      {/* Authentic Madinah Mushaf 8-point Floral Rosette SVG */}
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-full transition-colors duration-200 ${
          isPlaying
            ? "text-primary filter drop-shadow-[0_0_6px_var(--primary-glow)]"
            : isBookmarked
            ? "text-accent filter drop-shadow-[0_0_5px_var(--accent-glow)]"
            : "text-accent hover:text-primary"
        }`}
      >
        {/* Outer decorative 8 petal points */}
        <path
          d="M22 2 L24.8 6.5 L29.5 5 L30.8 10 L35.8 10.2 L35.2 15.4 L39.8 17.8 L37.2 22.2 L39.8 26.6 L35.2 29 L35.8 34.2 L30.8 34.4 L29.5 39.4 L24.8 37.9 L22 42.4 L19.2 37.9 L14.5 39.4 L13.2 34.4 L8.2 34.2 L8.8 29 L4.2 26.6 L6.8 22.2 L4.2 17.8 L8.8 15.4 L8.2 10.2 L13.2 10 L14.5 5 L19.2 6.5 Z"
          fill="currentColor"
          fillOpacity={isBookmarked ? "0.22" : isPlaying ? "0.25" : "0.08"}
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Concentric double rings */}
        <circle
          cx="22"
          cy="22"
          r="16"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.9"
        />
        <circle
          cx="22"
          cy="22"
          r="13.2"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeOpacity="0.6"
          strokeDasharray="1.5 1.5"
        />

        {/* 4 cardinal decorative pearls */}
        <circle cx="22" cy="7" r="1.2" fill="currentColor" />
        <circle cx="22" cy="37" r="1.2" fill="currentColor" />
        <circle cx="7" cy="22" r="1.2" fill="currentColor" />
        <circle cx="37" cy="22" r="1.2" fill="currentColor" />
      </svg>

      {/* Eastern Arabic Ayah Number */}
      <span
        className={`absolute inset-0 flex items-center justify-center font-bold tracking-tighter transition-colors ${
          isPlaying
            ? "text-primary font-black"
            : isBookmarked
            ? "text-accent font-black"
            : "text-foreground group-hover:text-primary"
        }`}
        style={{
          fontFamily: "var(--font-quran)",
          fontSize: arabicNum.length > 2 ? "0.40em" : arabicNum.length > 1 ? "0.46em" : "0.52em",
          lineHeight: 1,
          paddingTop: "0.06em",
        }}
      >
        {arabicNum}
      </span>

      {/* Bookmark indicator badge */}
      {isBookmarked && (
        <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-accent ring-2 ring-background animate-pulse" />
      )}
    </button>
  );
}
