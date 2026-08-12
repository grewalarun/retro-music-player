"use client";

interface BackgroundProps {
  image: string;
}

export default function Background({ image }: BackgroundProps) {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-ink-950">
      {/* Background image with slow cinematic zoom */}
      <div
        className="absolute inset-0 animate-slow-zoom bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
        role="img"
        aria-label="Ambient background scene"
      />

      {/* Dark transparent overlay so UI stays readable */}
      <div className="absolute inset-0 bg-ink-950/45" />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 35%, rgba(11,10,8,0.75) 100%)",
        }}
      />

      {/* Warm lamp-glow gradient rising from the bottom, ties to the "kerosene lamp" mood */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(242,178,92,0.18), transparent 70%)",
        }}
      />

      {/* Subtle film-grain / noise */}
      <div
        className="pointer-events-none absolute -inset-[10%] opacity-[0.05] animate-grain"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat",
        }}
      />
    </div>
  );
}
