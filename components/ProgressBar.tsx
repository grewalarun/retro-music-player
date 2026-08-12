"use client";

import { useRef } from "react";

interface ProgressBarProps {
  currentTime: number;
  duration: number;
  onSeek: (seconds: number) => void;
}

export default function ProgressBar({ currentTime, duration, onSeek }: ProgressBarProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const progress = duration > 0 ? Math.min(currentTime / duration, 1) : 0;

  function handleSeek(clientX: number) {
    const bar = barRef.current;
    if (!bar || duration <= 0) return;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
    onSeek(ratio * duration);
  }

  return (
    <div
      ref={barRef}
      role="slider"
      aria-label="Seek"
      aria-valuemin={0}
      aria-valuemax={Math.round(duration)}
      aria-valuenow={Math.round(currentTime)}
      tabIndex={0}
      onClick={(e) => handleSeek(e.clientX)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") onSeek(Math.min(currentTime + 5, duration));
        if (e.key === "ArrowLeft") onSeek(Math.max(currentTime - 5, 0));
      }}
      className="group relative h-3 w-full max-w-[220px] cursor-pointer select-none sm:max-w-xs"
    >
      <div className="absolute top-1/2 h-[2px] w-full -translate-y-1/2 rounded-full bg-lamp-100/15">
        <div
          className="h-full rounded-full bg-lamp-100/60 transition-[width] duration-150 ease-linear group-hover:bg-lamp-100/80"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
      <div
        className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lamp-50 opacity-0 shadow-glow transition-opacity duration-150 group-hover:opacity-100"
        style={{ left: `${progress * 100}%` }}
      />
    </div>
  );
}
