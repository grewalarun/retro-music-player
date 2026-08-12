import Background from "@/components/Background";
import Clock from "@/components/Clock";
import OnlineCount from "@/components/OnlineCount";
import ShareButton from "@/components/ShareButton";
import MusicPlayer from "@/components/MusicPlayer";
import { UI_CONFIG } from "@/lib/music-config";

export default function Home() {
  return (
    <main className="relative flex h-dvh w-full flex-col overflow-hidden">
      <Background image={UI_CONFIG.backgroundImage} />

      {/* Top bar: clock + share */}
      <div className="pointer-events-none flex items-center justify-between gap-4 p-5 sm:p-8">
        <div className="pointer-events-auto">{UI_CONFIG.showClock && <Clock />}</div>

        {UI_CONFIG.showOnlineCount && (
          <div className="pointer-events-auto flex justify-center">
            <OnlineCount />
          </div>
        )}

        <div className="pointer-events-auto">
          {UI_CONFIG.showShare && <ShareButton siteTitle={UI_CONFIG.siteTitle} />}
        </div>
      </div>

      {/* Spacer fills the middle so the player sits low, near the scene */}
      <div className="flex-1">
        {UI_CONFIG.logoImage && (
          <div className="pointer-events-none flex justify-center px-4">
            <img
              src={UI_CONFIG.logoImage}
              alt={UI_CONFIG.siteTitle}
              className="max-w-[600px] w-full object-contain"
            />
          </div>
        )}
      </div>

      {/* Floating radio control */}
      <div className="flex justify-center">
        <MusicPlayer />
      </div>
    </main>
  );
}
