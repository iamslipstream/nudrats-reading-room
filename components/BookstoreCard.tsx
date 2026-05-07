"use client";

import Image from "next/image";
import { useState } from "react";

export type Bookstore = {
  name: string;
  city: string;
  country: string;
  neighbourhood: string;
  cozyTagline: string;
  description: string;
  photoUrl: string | null;
  address: string | null;
  mapsUrl: string | null;
  rating: number | null;
};

export function BookstoreCard({ store, index }: { store: Bookstore; index: number }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = store.photoUrl && !imgFailed;
  const num = String(index + 1).padStart(2, "0");

  return (
    <article
      className="group relative rounded-2xl overflow-hidden bg-ink/55 border border-brass/15 lamp-glow lift paper-edge animate-fade-in-up"
      style={{ animationDelay: `${Math.min(index * 110, 800)}ms` }}
    >
      {/* photo */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#2a1a10] to-[#0d0805]">
        {showImage ? (
          <Image
            src={store.photoUrl!}
            alt={store.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <CardFallbackArt />
        )}
        {/* dark gradient bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        {/* soft inner ring */}
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/30" />

        {/* numeral plate */}
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="font-script text-3xl text-gold/90 leading-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
            №
          </span>
          <span className="font-display text-2xl text-gold/95 tracking-wider drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
            {num}
          </span>
        </div>

        {/* rating */}
        {store.rating !== null && (
          <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-ink/85 backdrop-blur-sm text-brass text-[11px] font-display tracking-widest border border-brass/25">
            ★ {store.rating.toFixed(1)}
          </div>
        )}
      </div>

      {/* body */}
      <div className="p-7 space-y-4">
        <header>
          <h3 className="font-display text-2xl sm:text-[1.65rem] text-paper leading-tight tracking-tight">
            {store.name}
          </h3>
          {store.neighbourhood && (
            <div className="font-serif italic text-brass/85 text-sm mt-1.5">
              {store.neighbourhood}
            </div>
          )}
          <div className="text-[10px] uppercase tracking-airy text-brass/55 mt-2">
            {store.city}
            {store.country ? ` · ${store.country}` : ""}
          </div>
        </header>

        {store.cozyTagline && (
          <p className="font-serif italic text-champagne/90 text-[1.05rem] leading-snug quote-open quote-close">
            {store.cozyTagline}
          </p>
        )}

        <p className="font-sans text-[13.5px] text-paper/70 leading-relaxed font-light">
          {store.description}
        </p>

        {(store.address || store.mapsUrl) && (
          <footer className="pt-4 mt-2 border-t border-brass/15 text-[11.5px] text-paper/55 flex items-start justify-between gap-3 font-sans">
            {store.address && <span className="flex-1 leading-relaxed">{store.address}</span>}
            {store.mapsUrl && (
              <a
                href={store.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brass/85 hover:text-gold whitespace-nowrap font-display tracking-widest uppercase text-[10px] transition border-b border-brass/30 hover:border-gold pb-0.5"
              >
                map →
              </a>
            )}
          </footer>
        )}
      </div>
    </article>
  );
}

function CardFallbackArt() {
  return (
    <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full">
      <defs>
        <pattern id="cardshelf" x="0" y="0" width="22" height="60" patternUnits="userSpaceOnUse">
          <rect width="22" height="60" fill="#2a1810" />
          <rect x="2" y="6" width="4" height="48" fill="#7a3d20" />
          <rect x="8" y="6" width="3" height="48" fill="#a85a2a" />
          <rect x="13" y="6" width="5" height="48" fill="#5a2a18" />
        </pattern>
        <radialGradient id="cardlamp" cx="50%" cy="60%" r="55%">
          <stop offset="0%" stopColor="#ffe1a3" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#1a0e08" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#cardshelf)" />
      <ellipse cx="200" cy="180" rx="220" ry="120" fill="url(#cardlamp)" />
    </svg>
  );
}
