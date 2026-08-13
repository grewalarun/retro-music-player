/**
 * ============================================================
 *  CONFIGURATION
 *  These are the two things you'll most likely want to change:
 *   1. MUSIC_CONFIG.playlistId  -> your YouTube playlist ID
 *   2. UI_CONFIG.backgroundImage -> your background image path
 * ============================================================
 */

export const MUSIC_CONFIG = {
  // The ID of the YouTube playlist to play from.
  // Found in a playlist URL: https://www.youtube.com/playlist?list=THIS_PART
  playlistId: "PLL9EloJS4UI3kv5PjGgdPqIgRQbwSH2G4",

  // Loop back to the first track after the last one finishes.
  loop: true,

  // Browsers block audio autoplay, so this should generally stay false.
  // Playback will begin the moment the visitor presses Play.
  autoplay: false,
};

export const UI_CONFIG = {
  // Path to the background image, relative to /public.
  backgroundImage: "/images/background.png",

  showClock: true,
  showShare: true,
  showProgress: true,
  showOnlineCount: true,
  logoImage: "/images/logo.png",

  // Site title used by the Share button.
  siteTitle: "Late Night Radio",
};

// A simple list of available playlists shown in the UI. Each entry has an
// `id` (the YouTube playlist ID) and a human-friendly `title`.
export const PLAYLISTS = [
  
  { id: "RDCLAK5uy_kWKAcJROkxDk9mOVmfDSv9cycK_-Ci2yA", title: "00s Bollywood Romance" },
  { id: "RDCLAK5uy_kXnbocSi1Rh6jx-gpFLvhE9Dl7jlm2f7Y", title: "70s Bollywood" },
  { id: "PLaeMhhBjE-uZzHwF41cpxmb8BHzkvF8yy", title: "90s Local Bus playlist" },
  { id: "PLAFjPVdERAkt7jNU1XW7EWXHLyYyf7Sux", title: "90s to 2000s Bollywood" },
  { id: "PLL9EloJS4UI3kv5PjGgdPqIgRQbwSH2G4", title: "Top Hits" },
];
