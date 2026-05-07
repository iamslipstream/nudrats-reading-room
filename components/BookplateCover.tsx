"use client";

import { useEffect, useState } from "react";

export function BookplateCover() {
  const [opened, setOpened] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hasShown, setHasShown] = useState(true);

  useEffect(() => {
    const seen = sessionStorage.getItem("bookplate-shown");
    if (seen) {
      setHidden(true);
      return;
    }
    setHasShown(false);
    const t1 = setTimeout(() => setOpened(true), 1100);
    const t2 = setTimeout(() => {
      setHidden(true);
      sessionStorage.setItem("bookplate-shown", "1");
    }, 3300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (hidden || hasShown) return null;

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-deep"
      style={{ pointerEvents: opened ? "none" : "auto" }}
    >
      <div
        className={`relative h-[82vh] w-[min(580px,92vw)] origin-left ${opened ? "animate-open-cover" : ""}`}
        style={{
          background:
            "linear-gradient(135deg, #1a0f08 0%, #3a2415 35%, #4d2f1c 55%, #261509 100%)",
          borderRight: "2px solid rgba(0,0,0,0.7)",
          boxShadow:
            "inset 0 0 80px rgba(0,0,0,0.55), 0 30px 100px rgba(0,0,0,0.7)",
        }}
      >
        {/* leather grain texture */}
        <div
          className="absolute inset-0 opacity-30 mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.5' numOctaves='3'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
          }}
        />

        {/* gilt borders */}
        <div className="absolute inset-5 border border-gold/40" />
        <div className="absolute inset-7 border border-gold/20" />
        <div className="absolute inset-9 border border-gold/10" />

        {/* corner ornaments */}
        {[
          "top-3 left-3",
          "top-3 right-3",
          "bottom-3 left-3",
          "bottom-3 right-3",
        ].map((pos) => (
          <span key={pos} className={`absolute ${pos} text-gold/60 text-xs select-none`}>
            ❦
          </span>
        ))}

        {/* bookplate text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-10 text-center">
          <div className="font-display tracking-airy text-[10px] uppercase gold-foil opacity-90">
            Ex Libris
          </div>
          <div className="my-7 flex items-center gap-3 opacity-60">
            <span className="block h-px w-10 bg-gold/50" />
            <span className="text-gold/60 text-[10px]">❦</span>
            <span className="block h-px w-10 bg-gold/50" />
          </div>

          <div className="font-script text-6xl sm:text-7xl gold-foil leading-none">
            Nudrat&rsquo;s
          </div>
          <div className="mt-2 font-display italic text-xl sm:text-2xl gold-foil tracking-wide">
            Reading Room
          </div>

          <div className="my-7 flex items-center gap-3 opacity-60">
            <span className="block h-px w-10 bg-gold/50" />
            <span className="text-gold/60 text-[10px]">❦</span>
            <span className="block h-px w-10 bg-gold/50" />
          </div>

          <p className="font-serif italic text-[13px] text-champagne/70 max-w-[18rem] leading-relaxed">
            For the quiet hours, the rainy afternoons,
            <br />
            and the readers who linger.
          </p>
        </div>
      </div>
    </div>
  );
}
