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
  playlistId: "PLaeMhhBjE-uZzHwF41cpxmb8BHzkvF8yy",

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
