"use client";

import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { memo } from "react";
interface PlayerControlsProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onPrevious: () => void;
  onNext: () => void;
  disabled?: boolean;
}

const ControlButton = memo(function ControlButton({
  onClick,
  label,
  size = "md",
  children,
  disabled,
}: {
  onClick: () => void;
  label: string;
  size?: "md" | "lg";
  children: React.ReactNode;
  disabled?: boolean;
}) {
  const dims = size === "lg" ? "h-14 w-14 sm:h-16 sm:w-16" : "h-10 w-10 sm:h-11 sm:w-11";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      disabled={disabled}
      className={`flex ${dims} items-center justify-center rounded-full border border-lamp-100/15 bg-black/25 text-lamp-50 backdrop-blur-md transition-all duration-300 hover:border-lamp-100/35 hover:bg-black/40 hover:shadow-glow active:scale-90 disabled:cursor-not-allowed disabled:opacity-40`}
    >
      {children}
    </button>
  );
}
);

function PlayerControls({
  isPlaying,
  onPlayPause,
  onPrevious,
  onNext,
  disabled,
}: PlayerControlsProps) {
  return (
    <div className="flex items-center gap-4 sm:gap-6">
      <ControlButton onClick={onPrevious} label="Previous track" disabled={disabled}>
        <SkipBack size={16} strokeWidth={1.75} fill="currentColor" />
      </ControlButton>

      <ControlButton onClick={onPlayPause} label={isPlaying ? "Pause" : "Play"} size="lg" disabled={disabled}>
        {isPlaying ? (
          <Pause size={22} strokeWidth={1.75} fill="currentColor" />
        ) : (
          <Play size={22} strokeWidth={1.75} fill="currentColor" className="ml-0.5" />
        )}
      </ControlButton>

      <ControlButton onClick={onNext} label="Next track" disabled={disabled}>
        <SkipForward size={16} strokeWidth={1.75} fill="currentColor" />
      </ControlButton>
    </div>
  );
}
export default memo(PlayerControls);