"use client";

import Image from "next/image";
import { useState } from "react";

export function Hero() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <figure className="animate-fade-in">
      <div className="relative w-full">
        {/* outer brass frame */}
        <div className="brass-frame rounded-2xl p-1.5 lamp-glow">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-ink-deep">
            {!imgFailed ? (
              <Image
                src="/hero.png"
                alt="A candlelit cross-section of a cozy bookshop with a sliding ladder, fireplace, and rain on the windows"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <FallbackHero />
            )}
            {/* rain overlay */}
            <div className="pointer-events-none absolute inset-0 rain-overlay opacity-35" />
            {/* warm vignette + interior glow */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 35% 75%, rgba(212,184,122,0.16) 0%, transparent 45%), radial-gradient(ellipse at 70% 25%, transparent 55%, rgba(0,0,0,0.5) 100%)",
              }}
            />
            {/* subtle inner border to feel like book illustration plate */}
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/30" />
          </div>
        </div>
      </div>
      <figcaption className="mt-5 text-center font-serif italic text-paper/55 text-sm tracking-wide">
        plate i. — <span className="text-brass/80">the room as it stands</span>
      </figcaption>
    </figure>
  );
}

function FallbackHero() {
  return (
    <svg
      viewBox="0 0 1600 900"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="lamp" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#ffe1a3" stopOpacity="1" />
          <stop offset="50%" stopColor="#d49858" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0e0a07" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wall" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#1a0e08" />
          <stop offset="100%" stopColor="#0a0604" />
        </linearGradient>
        <pattern id="shelves" x="0" y="0" width="40" height="14" patternUnits="userSpaceOnUse">
          <rect width="40" height="14" fill="#3a2418" />
          <rect x="0" y="0" width="6" height="14" fill="#7a3d20" />
          <rect x="8" y="0" width="4" height="14" fill="#a85a2a" />
          <rect x="14" y="0" width="7" height="14" fill="#5a2a18" />
          <rect x="23" y="0" width="5" height="14" fill="#8b4a26" />
          <rect x="30" y="0" width="6" height="14" fill="#3d1f10" />
        </pattern>
      </defs>

      <rect width="1600" height="900" fill="url(#wall)" />
      <rect x="120" y="80" width="1360" height="760" rx="20" fill="#0d0805" stroke="#6b4220" strokeWidth="14" />
      <ellipse cx="800" cy="500" rx="800" ry="420" fill="url(#lamp)" />

      <rect x="160" y="140" width="320" height="640" fill="url(#shelves)" opacity="0.95" />
      <rect x="1120" y="140" width="320" height="640" fill="url(#shelves)" opacity="0.95" />

      <rect x="700" y="540" width="200" height="220" fill="#1a0e08" />
      <rect x="720" y="560" width="160" height="180" fill="#3a1808" />
      <ellipse cx="800" cy="700" rx="55" ry="35" fill="#d49858" opacity="0.9" />
      <ellipse cx="800" cy="690" rx="30" ry="22" fill="#ffe1a3" />

      <path d="M 540 720 L 540 600 Q 540 580 560 580 L 660 580 Q 680 580 680 600 L 680 720 Z" fill="#2a1208" />
      <ellipse cx="610" cy="720" rx="90" ry="14" fill="#000" opacity="0.5" />

      <line x1="1080" y1="160" x2="1080" y2="780" stroke="#6a3a1a" strokeWidth="6" />
      <line x1="1100" y1="160" x2="1100" y2="780" stroke="#6a3a1a" strokeWidth="6" />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1="1080" y1={200 + i * 50} x2="1100" y2={200 + i * 50} stroke="#6a3a1a" strokeWidth="4" />
      ))}

      <line x1="800" y1="80" x2="800" y2="240" stroke="#3a2418" strokeWidth="3" />
      <ellipse cx="800" cy="260" rx="60" ry="30" fill="#2a1808" />
      <ellipse cx="800" cy="270" rx="40" ry="18" fill="#ffe1a3" opacity="0.9">
        <animate attributeName="opacity" values="0.7;1;0.85;1;0.75" dur="3.5s" repeatCount="indefinite" />
      </ellipse>

      {Array.from({ length: 60 }).map((_, i) => (
        <line
          key={i}
          x1={(i * 27) % 1600}
          y1={-20 + ((i * 17) % 200)}
          x2={((i * 27) % 1600) + 14}
          y2={((i * 17) % 200) + 60}
          stroke="#c8d8ea"
          strokeWidth="1.5"
          opacity="0.32"
        />
      ))}
    </svg>
  );
}
