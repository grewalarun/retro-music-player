/**
 * Thin helper around the YouTube IFrame Player API.
 *
 * This only loads the official script and hands back a promise that
 * resolves once `window.YT` is ready. It never touches YouTube's
 * private endpoints, never extracts media URLs, and never scrapes
 * anything — playback is entirely delegated to YouTube's own embedded
 * player, as required by their Terms of Service.
 */

let apiPromise: Promise<typeof window.YT> | null = null;

export function loadYouTubeIframeAPI(): Promise<typeof window.YT> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("YouTube API can only load in the browser"));
  }

  if (window.YT && window.YT.Player) {
    return Promise.resolve(window.YT);
  }

  if (apiPromise) {
    return apiPromise;
  }

  apiPromise = new Promise((resolve, reject) => {
    const existingScript = document.getElementById("youtube-iframe-api");

    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousCallback?.();
      resolve(window.YT);
    };

    if (!existingScript) {
      const script = document.createElement("script");
      script.id = "youtube-iframe-api";
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => reject(new Error("Failed to load the YouTube IFrame API"));
      document.body.appendChild(script);
    }

    // Safety timeout in case the callback never fires (blocked script, etc).
    setTimeout(() => {
      if (!window.YT || !window.YT.Player) {
        reject(new Error("Timed out waiting for the YouTube IFrame API"));
      }
    }, 10000);
  });

  return apiPromise;
}

export interface PlayerState {
  isPlaying: boolean;
  isBuffering: boolean;
  currentTime: number;
  duration: number;
  title: string;
  artist: string;
  videoId?: string;
  error: string | null;
  ready: boolean;
}

export const initialPlayerState: PlayerState = {
  isPlaying: false,
  isBuffering: false,
  currentTime: 0,
  duration: 0,
  title: "",
  artist: "",
  videoId: undefined,
  error: null,
  ready: false,
};

// Minimal ambient typings for the pieces of the YT IFrame API we use.
declare global {
  interface Window {
    YT: {
      Player: new (
        elementId: string,
        options: YTPlayerOptions
      ) => YTPlayer;
      PlayerState: {
        UNSTARTED: -1;
        ENDED: 0;
        PLAYING: 1;
        PAUSED: 2;
        BUFFERING: 3;
        CUED: 5;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export interface YTPlayerOptions {
  height?: string | number;
  width?: string | number;
  playerVars?: Record<string, string | number>;
  events?: {
    onReady?: (event: { target: YTPlayer }) => void;
    onStateChange?: (event: { data: number; target: YTPlayer }) => void;
    onError?: (event: { data: number; target: YTPlayer }) => void;
  };
}

export interface YTVideoData {
  title?: string;
  author?: string;
  video_id?: string;
}

export interface YTPlayer {
  playVideo(): void;
  pauseVideo(): void;
  nextVideo(): void;
  previousVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  getCurrentTime(): number;
  getDuration(): number;
  getVideoData(): YTVideoData;
  getPlayerState(): number;
  setLoop(loop: boolean): void;
  mute(): void;
  unMute(): void;
  destroy(): void;
}
