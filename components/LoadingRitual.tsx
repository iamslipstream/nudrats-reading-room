"use client";

import { useEffect, useState } from "react";

function lines(city: string): string[] {
  return [
    "Pulling on my coat against the rain…",
    `Catching the last tram into ${city}…`,
    "Past the lamplit cafés on the corner…",
    "Pushing open a heavy wooden door…",
    "Asking the bookseller for her favourites…",
    "She thinks for a moment, then smiles…",
    "Eight names, written in pencil on the back of a receipt…",
    "Walking back to you through the rain…",
  ];
}

export function LoadingRitual({ city }: { city: string }) {
  const all = lines(city);
  const [i, setI] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setI((prev) => (prev + 1) % all.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [all.length]);

  return (
    <div className="py-16 sm:py-20 animate-fade-in">
      {/* Candle */}
      <div className="flex justify-center mb-12">
        <Candle />
      </div>

      {/* Rotating narrative */}
      <div
        className="text-center min-h-[3rem] mb-16"
        aria-live="polite"
      >
        <p
          key={i}
          className="font-serif italic text-paper/80 text-lg sm:text-xl tracking-wide animate-narrative-fade"
          style={{ animationDuration: "2.4s", animationFillMode: "both" }}
        >
          {all[i]}
        </p>
      </div>

      {/* Skeleton grid — 8 placeholders shimmering quietly */}
      <div className="grid gap-8 sm:gap-10 sm:grid-cols-2 lg:grid-cols-3 opacity-70">
        {Array.from({ length: 8 }).map((_, idx) => (
          <SkeletonCard key={idx} index={idx} />
        ))}
      </div>
    </div>
  );
}

function Candle() {
  return (
    <div className="relative w-32 h-40">
      {/* halo glow */}
      <div
        className="absolute left-1/2 top-2 -translate-x-1/2 w-32 h-32 rounded-full blur-2xl animate-glow-pulse"
        style={{
          background:
            "radial-gradient(circle, rgba(255,225,163,0.55) 0%, rgba(212,152,88,0.15) 40%, transparent 70%)",
        }}
      />

      {/* smoke wisps */}
      <span
        className="absolute left-1/2 top-3 -translate-x-1/2 w-1.5 h-3 rounded-full bg-paper/30 blur-sm animate-smoke"
        style={{ animationDelay: "0s" }}
      />
      <span
        className="absolute left-1/2 top-3 -translate-x-1/2 w-1 h-2 rounded-full bg-paper/25 blur-sm animate-smoke"
        style={{ animationDelay: "1.3s" }}
      />
      <span
        className="absolute left-1/2 top-3 -translate-x-1/2 w-1.5 h-2 rounded-full bg-paper/20 blur-sm animate-smoke"
        style={{ animationDelay: "2.6s" }}
      />

      {/* flame */}
      <div
        className="absolute left-1/2 top-6 -translate-x-1/2 w-6 h-10 rounded-full animate-flicker"
        style={{
          background:
            "radial-gradient(ellipse 50% 70% at 50% 60%, #ffe1a3 0%, #d49858 50%, #6b1f2a 85%, transparent 100%)",
          filter: "blur(0.5px)",
        }}
      />
      <div
        className="absolute left-1/2 top-9 -translate-x-1/2 w-3 h-5 rounded-full animate-flicker"
        style={{
          background: "radial-gradient(circle at 50% 60%, #fff7d8 0%, #ffe1a3 60%, transparent 100%)",
          animationDelay: "0.4s",
        }}
      />

      {/* wick */}
      <div className="absolute left-1/2 top-14 -translate-x-1/2 w-[2px] h-3 bg-ink-deep" />

      {/* candle body — wax */}
      <div
        className="absolute left-1/2 top-16 -translate-x-1/2 w-12 h-20 rounded-t-lg"
        style={{
          background:
            "linear-gradient(180deg, #f1e6cf 0%, #e8d5b4 30%, #d4b87a 80%, #a88752 100%)",
          boxShadow:
            "inset -3px 0 6px rgba(0,0,0,0.25), inset 3px 0 4px rgba(255,255,255,0.15), 0 6px 30px rgba(212,184,122,0.35)",
        }}
      >
        {/* wax drip */}
        <div className="absolute left-1.5 top-3 w-2 h-6 rounded-full bg-champagne/80 blur-[0.5px]" />
        <div className="absolute right-2 top-8 w-1.5 h-4 rounded-full bg-champagne/60 blur-[0.5px]" />
      </div>

      {/* saucer */}
      <div
        className="absolute left-1/2 bottom-0 -translate-x-1/2 w-20 h-2 rounded-full"
        style={{
          background: "radial-gradient(ellipse, #c9a36b 0%, #6b4220 70%, transparent 100%)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
        }}
      />
    </div>
  );
}

function SkeletonCard({ index }: { index: number }) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <div
      className="relative rounded-2xl overflow-hidden bg-ink/40 border border-brass/10 lamp-glow paper-edge animate-fade-in-up"
      style={{ animationDelay: `${Math.min(index * 90, 700)}ms`, animationDuration: "1s" }}
    >
      {/* photo placeholder with shimmer */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#1a1208] to-[#0a0604]">
        <div
          className="absolute inset-0 animate-shimmer"
          style={{
            backgroundImage:
              "linear-gradient(90deg, transparent 0%, rgba(212,184,122,0.06) 50%, transparent 100%)",
            backgroundSize: "200% 100%",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />

        {/* numeral plate */}
        <div className="absolute top-4 left-4 flex items-center gap-2 opacity-50">
          <span className="font-script text-3xl text-gold/60 leading-none">№</span>
          <span className="font-display text-2xl text-gold/65 tracking-wider">{num}</span>
        </div>
      </div>

      {/* body skeleton */}
      <div className="p-7 space-y-4">
        <div className="space-y-2">
          <SkeletonLine width="70%" height="1.5rem" />
          <SkeletonLine width="40%" height="0.85rem" />
          <SkeletonLine width="30%" height="0.6rem" />
        </div>
        <div className="space-y-1.5 pt-1">
          <SkeletonLine width="95%" height="0.85rem" />
          <SkeletonLine width="80%" height="0.85rem" />
        </div>
        <div className="space-y-1.5 pt-2">
          <SkeletonLine width="100%" height="0.7rem" opacity={0.5} />
          <SkeletonLine width="92%" height="0.7rem" opacity={0.5} />
          <SkeletonLine width="60%" height="0.7rem" opacity={0.5} />
        </div>
      </div>
    </div>
  );
}

function SkeletonLine({
  width,
  height,
  opacity = 0.7,
}: {
  width: string;
  height: string;
  opacity?: number;
}) {
  return (
    <div
      className="rounded-sm relative overflow-hidden"
      style={{
        width,
        height,
        backgroundColor: `rgba(212, 184, 122, ${opacity * 0.12})`,
      }}
    >
      <div
        className="absolute inset-0 animate-shimmer"
        style={{
          backgroundImage:
            "linear-gradient(90deg, transparent 0%, rgba(212,184,122,0.18) 50%, transparent 100%)",
          backgroundSize: "200% 100%",
        }}
      />
    </div>
  );
}
