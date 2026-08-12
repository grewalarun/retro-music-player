"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import { loadYouTubeIframeAPI, YTPlayer } from "@/lib/youtube";

export interface YouTubePlayerHandle {
  play: () => void;
  pause: () => void;
  next: () => void;
  previous: () => void;
  seekTo: (seconds: number) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
}

interface YouTubePlayerProps {
  playlistId: string;
  loop: boolean;
  autoplay: boolean;
  onReady: () => void;
  onStateChange: (data: number, player: YTPlayer) => void;
  onError: (code: number) => void;
}

const ELEMENT_ID = "yt-iframe-player";

const YouTubePlayer = forwardRef<YouTubePlayerHandle, YouTubePlayerProps>(
  function YouTubePlayer({ playlistId, loop, autoplay, onReady, onStateChange, onError }, ref) {
    const playerRef = useRef<YTPlayer | null>(null);
    const callbacksRef = useRef({ onReady, onStateChange, onError });
    callbacksRef.current = { onReady, onStateChange, onError };

    useEffect(() => {
      let cancelled = false;

      loadYouTubeIframeAPI()
        .then((YT) => {
          if (cancelled) return;

          playerRef.current = new YT.Player(ELEMENT_ID, {
            height: "1",
            width: "1",
            playerVars: {
              listType: "playlist",
              list: playlistId,
              autoplay: autoplay ? 1 : 0,
              controls: 0,
              disablekb: 1,
              modestbranding: 1,
              rel: 0,
              playsinline: 1,
              fs: 0,
              loop: loop ? 1 : 0,
            },
            events: {
              onReady: () => {
                callbacksRef.current.onReady();
              },
              onStateChange: (event) => {
                callbacksRef.current.onStateChange(event.data, event.target);
              },
              onError: (event) => {
                callbacksRef.current.onError(event.data);
              },
            },
          });
        })
        .catch(() => {
          callbacksRef.current.onError(-1);
        });

      return () => {
        cancelled = true;
        playerRef.current?.destroy();
        playerRef.current = null;
      };
      // Player is intentionally created once per playlist/loop config.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [playlistId, loop]);

    useImperativeHandle(ref, () => ({
      play: () => playerRef.current?.playVideo(),
      pause: () => playerRef.current?.pauseVideo(),
      next: () => playerRef.current?.nextVideo(),
      previous: () => playerRef.current?.previousVideo(),
      seekTo: (seconds: number) => playerRef.current?.seekTo(seconds, true),
      getCurrentTime: () => playerRef.current?.getCurrentTime() ?? 0,
      getDuration: () => playerRef.current?.getDuration() ?? 0,
    }));

    return (
      // The real YouTube iframe is technically present (as required by the
      // IFrame API terms) but visually reduced to a 1px, invisible node —
      // all visible interaction happens through the custom UI on top.
      <div className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0">
        <div id={ELEMENT_ID} />
      </div>
    );
  }
);

export default YouTubePlayer;
