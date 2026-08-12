"use client";

import { useEffect, useState } from "react";

interface TrackInfoProps {
  title: string;
  artist: string;
  isBuffering: boolean;
}

export default function TrackInfo({ title, artist, isBuffering }: TrackInfoProps) {
  const [displayTitle, setDisplayTitle] = useState(title);
  const [displayArtist, setDisplayArtist] = useState(artist);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (title === displayTitle && artist === displayArtist) return;

    // Fade the old text out, swap the text, then fade the new text in.
    setVisible(false);
    const swap = setTimeout(() => {
      setDisplayTitle(title);
      setDisplayArtist(artist);
      setVisible(true);
    }, 220);

    return () => clearTimeout(swap);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, artist]);

  const hasTrack = displayTitle.length > 0;

  return (
    <div
      className={`max-w-[80vw] text-center transition-all duration-300 ease-out sm:max-w-md ${
        visible ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
      }`}
    >
      {hasTrack ? (
        <p className="truncate text-sm font-light tracking-wide text-lamp-50/90 sm:text-base">
          <span className="font-display italic">{displayTitle}</span>
          {displayArtist && (
            <span className="text-lamp-50/50"> {"\u00B7"} {displayArtist}</span>
          )}
          {isBuffering && <span className="ml-2 text-lamp-50/40">buffering{"\u2026"}</span>}
        </p>
      ) : (
        <p className="text-sm font-light italic tracking-wide text-lamp-50/50">
          Click play to start the music
        </p>
      )}
    </div>
  );
}
