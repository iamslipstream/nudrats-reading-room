"use client";

import { useEffect, useRef, useState } from "react";

const TRACK_SRC = "/ambient.mp3";
const REMOTE_FALLBACK = "https://cdn.pixabay.com/audio/2022/03/15/audio_d6b2d28d6f.mp3";

export function AmbientAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [src, setSrc] = useState(TRACK_SRC);

  useEffect(() => {
    fetch(TRACK_SRC, { method: "HEAD" })
      .then((r) => { if (!r.ok) setSrc(REMOTE_FALLBACK); })
      .catch(() => setSrc(REMOTE_FALLBACK));
  }, []);

  function toggle() {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      a.volume = 0.32;
      a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      a.pause();
      setPlaying(false);
    }
  }

  return (
    <>
      <audio ref={audioRef} src={src} loop preload="none" />
      <button
        onClick={toggle}
        aria-label={playing ? "Mute ambient sound" : "Play ambient sound"}
        title={playing ? "Mute the rain" : "Let it rain"}
        className="h-10 w-10 rounded-full bg-ink/70 border border-brass/30 backdrop-blur-sm flex items-center justify-center hover:border-gold/60 transition-all duration-700 lamp-glow"
      >
        <svg viewBox="0 0 24 24" className={`w-4 h-4 ${playing ? "animate-flicker" : "opacity-55"}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" style={{ color: "var(--brass)" }}>
          <path d="M3 14c1-2 1-4 0-6" />
          <path d="M7 18c2-3 2-9 0-12" />
          <path d="M12 21c3-4 3-14 0-18" />
          <path d="M17 19c2-3 2-11 0-14" />
          <path d="M21 16c1-2 1-6 0-8" />
        </svg>
      </button>
    </>
  );
}
