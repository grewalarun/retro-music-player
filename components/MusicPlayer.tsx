"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import YouTubePlayer, { YouTubePlayerHandle } from "./YouTubePlayer";
import PlayerControls from "./PlayerControls";
import TrackInfo from "./TrackInfo";
import ProgressBar from "./ProgressBar";
import { initialPlayerState, PlayerState, YTPlayer } from "@/lib/youtube";
import { MUSIC_CONFIG, UI_CONFIG } from "@/lib/music-config";

// Mirrors window.YT.PlayerState without requiring the API to have loaded yet.
const YT_STATE = {
  UNSTARTED: -1,
  ENDED: 0,
  PLAYING: 1,
  PAUSED: 2,
  BUFFERING: 3,
  CUED: 5,
};

export default function MusicPlayer() {
  const [state, setState] = useState<PlayerState>(initialPlayerState);
  const [showHint, setShowHint] = useState(false);
  const playerHandle = useRef<YouTubePlayerHandle>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const shouldAutoplayNextRef = useRef(false);
  const [currentPlaylistId, setCurrentPlaylistId] = useState<string>(
    typeof window !== "undefined" && window.localStorage.getItem("selected-playlist-id")
      ? (window.localStorage.getItem("selected-playlist-id") as string)
      : MUSIC_CONFIG.playlistId
  );

  const readVideoInfo = useCallback((player: YTPlayer) => {
    const data = player.getVideoData();
    setState((prev) => ({
      ...prev,
      title: data.title || prev.title,
      artist: data.author || prev.artist,
      videoId: data.video_id,
    }));
  }, []);

  const startPolling = useCallback(() => {
    if (pollRef.current) return;
    pollRef.current = setInterval(() => {
      const handle = playerHandle.current;
      if (!handle) return;
      setState((prev) => ({
        ...prev,
        currentTime: handle.getCurrentTime(),
        duration: handle.getDuration(),
      }));
    }, 500);
  }, []);

  const stopPolling = useCallback(() => {
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }
  }, []);

  useEffect(() => stopPolling, [stopPolling]);

  const handleReady = useCallback(() => {
    setState((prev) => ({ ...prev, ready: true, error: null }));
    if (MUSIC_CONFIG.autoplay || shouldAutoplayNextRef.current) {
      playerHandle.current?.play();
      shouldAutoplayNextRef.current = false;
    }
  }, []);

  const handleStateChange = useCallback(
    (data: number, player: YTPlayer) => {
      readVideoInfo(player);

      switch (data) {
        case YT_STATE.PLAYING:
          setState((prev) => ({ ...prev, isPlaying: true, isBuffering: false, error: null }));
          startPolling();
          setShowHint(false);
          break;
        case YT_STATE.PAUSED:
          setState((prev) => ({ ...prev, isPlaying: false, isBuffering: false }));
          stopPolling();
          break;
        case YT_STATE.BUFFERING:
          setState((prev) => ({ ...prev, isBuffering: true }));
          break;
        case YT_STATE.ENDED:
          stopPolling();
          // The player itself advances automatically when using a playlist
          // with loop enabled; this covers the non-loop case explicitly.
          if (!MUSIC_CONFIG.loop) {
            setState((prev) => ({ ...prev, isPlaying: false }));
          }
          break;
        case YT_STATE.CUED:
        case YT_STATE.UNSTARTED:
        default:
          break;
      }
    },
    [readVideoInfo, startPolling, stopPolling]
  );

  const handleError = useCallback((code: number) => {
    let message = "Unable to play this track. Trying the next song\u2026";
    if (code === -1) {
      message = "Couldn't load the player. Please refresh the page.";
    }
    setState((prev) => ({ ...prev, error: message, isPlaying: false }));

    // Skip past unavailable / private / deleted videos automatically.
    if (code === 2 || code === 5 || code === 100 || code === 101 || code === 150) {
      setTimeout(() => playerHandle.current?.next(), 1200);
    }
  }, []);

  const togglePlayPause = useCallback(() => {
    if (!state.ready) return;
    if (state.isPlaying) {
      playerHandle.current?.pause();
    } else {
      playerHandle.current?.play();
      setShowHint(false);
    }
  }, [state.ready, state.isPlaying]);

  const handlePrevious = useCallback(() => {
    playerHandle.current?.previous();
  }, []);

  const handleNext = useCallback(() => {
    playerHandle.current?.next();
  }, []);

  const handleSeek = useCallback((seconds: number) => {
    playerHandle.current?.seekTo(seconds);
    setState((prev) => ({ ...prev, currentTime: seconds }));
  }, []);

  // Keyboard shortcuts: Space = play/pause, arrows = prev/next.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      const isTypingContext =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable;
      if (isTypingContext) return;

      if (e.code === "Space") {
        e.preventDefault();
        togglePlayPause();
      } else if (e.code === "ArrowLeft") {
        handlePrevious();
      } else if (e.code === "ArrowRight") {
        handleNext();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [togglePlayPause, handlePrevious, handleNext]);

  // Nudge the visitor toward the Play button once the player is ready
  // but nothing has started (covers blocked-autoplay + first visit).
  useEffect(() => {
    if (state.ready && !state.isPlaying && !state.title) {
      const t = setTimeout(() => setShowHint(true), 1500);
      return () => clearTimeout(t);
    }
    setShowHint(false);
  }, [state.ready, state.isPlaying, state.title]);

  // Listen for playlist changes from the selector
  useEffect(() => {
    function onChange(e: Event) {
      const custom = e as CustomEvent<string>;
      if (custom?.detail) setCurrentPlaylistId(custom.detail);
    }

    window.addEventListener("playlistChange", onChange as EventListener);
    return () => window.removeEventListener("playlistChange", onChange as EventListener);
  }, []);

  // Reset player state when playlist changes and trigger autoplay
  useEffect(() => {
    stopPolling();
    setState(initialPlayerState);
    shouldAutoplayNextRef.current = true;
  }, [currentPlaylistId, stopPolling]);

  const isMisconfigured = currentPlaylistId === "YOUR_YOUTUBE_PLAYLIST_ID" || !currentPlaylistId;

  return (
    <div className="pointer-events-auto flex flex-col items-center gap-4 px-4 pb-8 sm:pb-10">
      {isMisconfigured ? (
        <p className="mb-1 max-w-xs text-center text-xs text-lamp-100/60">
          Add your YouTube playlist ID in{" "}
          <code className="rounded bg-black/40 px-1 py-0.5 font-mono">lib/music-config.ts</code>{" "}
          to start listening.
        </p>
      ) : (
        <>
          {state.error && (
            <p role="alert" className="max-w-xs text-center text-xs text-ember/90">
              {state.error}
            </p>
          )}

          {showHint && !state.error && (
            <p className="max-w-xs text-center text-xs italic text-lamp-100/50 animate-fade-in">
              Click play to start the music.
            </p>
          )}

          <TrackInfo title={state.title} artist={state.artist} isBuffering={state.isBuffering} />

          {UI_CONFIG.showProgress && (
            <ProgressBar currentTime={state.currentTime} duration={state.duration} onSeek={handleSeek} />
          )}

          <PlayerControls
            isPlaying={state.isPlaying}
            onPlayPause={togglePlayPause}
            onPrevious={handlePrevious}
            onNext={handleNext}
            disabled={!state.ready}
          />
        </>
      )}

      {!isMisconfigured && (
          <YouTubePlayer
            ref={playerHandle}
            playlistId={currentPlaylistId}
            loop={MUSIC_CONFIG.loop}
            autoplay={MUSIC_CONFIG.autoplay}
            onReady={handleReady}
            onStateChange={handleStateChange}
            onError={handleError}
          />
      )}
    </div>
  );
}
