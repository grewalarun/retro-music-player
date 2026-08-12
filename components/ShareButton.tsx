"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";

interface ShareButtonProps {
  siteTitle: string;
}

export default function ShareButton({ siteTitle }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url = typeof window !== "undefined" ? window.location.href : "";

    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({ title: siteTitle, url });
        return;
      }
    } catch {
      // User cancelled or share failed — fall through to clipboard copy.
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access denied; silently ignore, nothing destructive to do.
    }
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleShare}
        aria-label="Share"
        className="flex items-center gap-2 rounded-full border border-lamp-100/15 bg-black/25 px-3 py-2 text-lamp-100/80 backdrop-blur-md transition-all duration-300 hover:border-lamp-100/30 hover:bg-black/40 hover:text-lamp-100 active:scale-95 sm:px-4"
      >
        <Share2 size={15} strokeWidth={1.75} />
        <span className="hidden text-xs tracking-[0.15em] sm:inline">SHARE</span>
      </button>

      <div
        role="status"
        className={`pointer-events-none absolute right-0 top-full mt-2 whitespace-nowrap rounded-md border border-lamp-100/15 bg-black/70 px-3 py-1.5 text-xs text-lamp-100/90 backdrop-blur-md transition-all duration-300 ${
          copied ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
        }`}
      >
        Link copied!
      </div>
    </div>
  );
}
