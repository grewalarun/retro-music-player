# Late Night Radio — Retro Music Player

A single-page, atmospheric music player built with Next.js (App Router) that
streams a YouTube playlist through a minimal, custom "radio" interface —
no visible YouTube chrome, no CD, no dashboard, just a scene, a clock, and
three small controls.

## Quick start

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## 1. Add your background image

Drop an image at:

```
public/images/background.jpg
```

Or point to a different path/filename by editing `UI_CONFIG.backgroundImage`
in `lib/music-config.ts`:

```ts
export const UI_CONFIG = {
  backgroundImage: "/images/background.jpg",
  ...
};
```

A warm, nostalgic photo works best — a dimly lit room, an old radio, a
kerosene lamp, a student's desk at night. Aim for at least 1920×1080 and
keep the file under ~500KB so it loads quickly.

## 2. Set your YouTube playlist

Open `lib/music-config.ts` and set your playlist ID:

```ts
export const MUSIC_CONFIG = {
  playlistId: "YOUR_YOUTUBE_PLAYLIST_ID",
  loop: true,
  autoplay: false,
};
```

The playlist ID is the `list=` parameter in a playlist URL, e.g.:

```
https://www.youtube.com/playlist?list=PLxxxxxxxxxxxxxxxxxxxxxxxx
                                       ^^^^^^^^^^^^^^^^^^^^^^^^^^
                                       this part
```

The playlist must be public or unlisted so the embedded player can read it.

## 3. Run it

```bash
npm run dev      # local development
npm run build    # production build
npm start        # serve the production build
```

## How it works

- **Background.tsx** — full-viewport image with a dark overlay, vignette,
  a warm lamp-glow gradient, subtle film grain, and a very slow zoom.
- **Clock.tsx** — a live digital clock, top-left, updated every second.
- **ShareButton.tsx** — top-right; uses the Web Share API where available,
  otherwise copies the page URL to the clipboard.
- **YouTubePlayer.tsx** — loads the official YouTube IFrame Player API and
  renders the real (but visually hidden, 1×1px) iframe required by
  YouTube's terms. All playback — play, pause, skip, seek — is delegated
  to this legitimate embedded player. Nothing is downloaded, scraped, or
  extracted.
- **MusicPlayer.tsx** — orchestrates player state, keyboard shortcuts
  (Space / ←/→), error recovery (auto-skips unavailable videos), and
  renders the controls, track info, and progress bar.
- **TrackInfo.tsx**, **ProgressBar.tsx**, **PlayerControls.tsx** — the
  small floating "radio" UI itself.

## Notes

- Browsers block autoplay-with-sound, so playback always starts on the
  visitor's first click of Play — this is expected, not a bug.
- If a track in the playlist is private, deleted, or region-locked, the
  player shows a brief message and automatically advances to the next
  track.
- Reduced-motion preferences are respected (grain/zoom animations turn
  off automatically).
