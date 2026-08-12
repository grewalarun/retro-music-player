"use client";

import { useEffect, useRef, useState } from "react";

const API_ENDPOINT = "/api/online";
const HEARTBEAT_INTERVAL = 15_000;
const REFRESH_INTERVAL = 10_000;

function getVisitorId() {
  if (typeof window === "undefined") return null;
  const storageKey = "online-count-visitor-id";
  let id = window.localStorage.getItem(storageKey);
  if (!id) {
    id = `${Math.random().toString(36).slice(2)}-${Date.now()}`;
    window.localStorage.setItem(storageKey, id);
  }
  return id;
}

async function sendHeartbeat(id: string) {
  await fetch(API_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id }),
  });
}

async function fetchCount() {
  const response = await fetch(API_ENDPOINT, { cache: "no-store" });
  if (!response.ok) throw new Error("Failed to load online count");
  const data = await response.json();
  return data.count as number;
}

export default function OnlineCount() {
  const [count, setCount] = useState<number | null>(null);
  const visitorId = useRef<string | null>(null);

  useEffect(() => {
    visitorId.current = getVisitorId();
    if (!visitorId.current) return;

    let active = true;
    const refresh = async () => {
      if (!active) return;
      try {
        await sendHeartbeat(visitorId.current!);
        const latest = await fetchCount();
        setCount(latest);
      } catch {
        // Keep the previous count if the request fails.
      }
    };

    refresh();
    const heartbeatTimer = setInterval(() => {
      sendHeartbeat(visitorId.current!);
    }, HEARTBEAT_INTERVAL);
    const refreshTimer = setInterval(refresh, REFRESH_INTERVAL);

    return () => {
      active = false;
      clearInterval(heartbeatTimer);
      clearInterval(refreshTimer);
    };
  }, []);

  return (
    <div
      className="rounded-full border border-lamp-100/15 bg-black/25 px-3 py-2 text-[10px] font-medium uppercase tracking-[0.3em] text-lamp-100/80 shadow-[0_0_24px_rgba(0,0,0,0.12)]"
      aria-live="polite"
    >
      {count === null ? (
        "Loading online count..."
      ) : (
        <span className="flex items-center justify-center gap-2 text-center">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(34,197,94,0.45)]" />
          <span>{count} online</span>
        </span>
      )}
    </div>
  );
}
