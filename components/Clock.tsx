"use client";

import { useEffect, useState } from "react";

const DAYS = [
  "SUNDAY",
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
];

const MONTHS = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export default function Clock() {
  // Start as null so the very first server-rendered markup and the
  // first client render match (avoids a hydration mismatch), then
  // fill in the real time once mounted.
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const time = now
    ? `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
    : "--:--:--";

  const date = now
    ? `${DAYS[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()}`
    : "";

  return (
    <div
      className="select-none font-mono text-lamp-100/90"
      style={{ textShadow: "0 1px 8px rgba(0,0,0,0.6)" }}
      aria-live="off"
    >
      <div className="text-lg tracking-[0.15em] sm:text-xl">{time}</div>
      <div className="mt-0.5 text-[10px] tracking-[0.2em] text-lamp-100/60 sm:text-xs">
        {date}
      </div>
    </div>
  );
}
