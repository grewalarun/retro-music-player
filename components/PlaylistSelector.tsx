"use client";

import { useEffect, useState } from "react";
import { PLAYLISTS } from "@/lib/music-config";

const STORAGE_KEY = "selected-playlist-id";

export default function PlaylistSelector() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string>(() => {
    if (typeof window !== "undefined") {
      return window.localStorage.getItem(STORAGE_KEY) || PLAYLISTS[0]?.id || "";
    }
    return PLAYLISTS[0]?.id || "";
  });

  useEffect(() => {
    if (!selected) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, selected);
    } catch {}
    // notify the player
    window.dispatchEvent(new CustomEvent("playlistChange", { detail: selected }));
  }, [selected]);

  return (
    <div className="pointer-events-auto">
      <div className="relative">
        <button
          aria-label="Playlists"
          onClick={() => setOpen((v) => !v)}
          className="rounded-full bg-black/50 backdrop-blur-md p-3 text-lamp-100 hover:scale-95 active:scale-95 shadow-md border border-lamp-100/10"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 6H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M3 12H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M3 18H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {open && (
          <div className="absolute bottom-12 right-0 w-56 rounded-lg bg-black/70 border border-lamp-100/10 p-2 shadow-xl">
            <div className="text-xs font-semibold uppercase text-lamp-100/80 px-2 pb-2">Playlists</div>
            <ul className="flex flex-col gap-1">
              {PLAYLISTS.map((p) => (
                <li key={p.id}>
                  <button
                    onClick={() => {
                      setSelected(p.id);
                      setOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-md hover:bg-white/5 ${
                      selected === p.id ? "bg-emerald-600/20 font-semibold" : ""
                    }`}
                  >
                    {p.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
 }
// "use client";

// import { useEffect, useState } from "react";
// import { PLAYLISTS } from "@/lib/music-config";

// export default function PlaylistSelector() {
//   const [open, setOpen] = useState(false);
//   const [selected, setSelected] = useState<string | null>(null);

//   useEffect(() => {
//     const stored = typeof window !== "undefined" ? window.localStorage.getItem("selected-playlist-id") : null;
//     if (stored) setSelected(stored);
//   }, []);

//   function change(id: string) {
//     setSelected(id);
//     if (typeof window !== "undefined") {
//       window.localStorage.setItem("selected-playlist-id", id);
//       window.dispatchEvent(new CustomEvent("playlistChange", { detail: id }));
//     }
//     setOpen(false);
//   }

//   return (
//     <div className="relative">
//       <button
//         type="button"
//         onClick={() => setOpen((v) => !v)}
//         className="rounded-full border border-lamp-100/10 bg-black/20 px-3 py-1 text-sm text-lamp-100/80 backdrop-blur-md"
//       >
//         {selected ? PLAYLISTS.find((p) => p.id === selected)?.title || "Playlist" : "Select Playlist"}
//       </button>

//       {open && (
//         <div className="absolute left-1/2 top-full z-20 mt-2 w-56 -translate-x-1/2 rounded-md border border-lamp-100/10 bg-black/80 p-2">
//           {PLAYLISTS.map((p) => (
//             <button
//               key={p.id}
//               onClick={() => change(p.id)}
//               className={`block w-full cursor-pointer rounded px-3 py-2 text-left text-sm hover:bg-white/5 ${
//                 selected === p.id ? "bg-white/5 font-semibold" : ""
//               }`}
//             >
//               {p.title}
//             </button>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
