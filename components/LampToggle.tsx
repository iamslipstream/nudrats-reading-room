"use client";

import { useEffect, useState } from "react";

export function LampToggle() {
  const [afterHours, setAfterHours] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("after-hours") === "1";
    setAfterHours(saved);
    document.documentElement.dataset.mode = saved ? "afterhours" : "";
  }, []);

  function toggle() {
    const next = !afterHours;
    setAfterHours(next);
    document.documentElement.dataset.mode = next ? "afterhours" : "";
    localStorage.setItem("after-hours", next ? "1" : "0");
  }

  return (
    <button
      onClick={toggle}
      aria-label={afterHours ? "Switch to daytime" : "Switch to after hours"}
      title={afterHours ? "Daytime" : "After hours — lamplit mode"}
      className="h-10 px-4 rounded-full bg-ink/70 border border-brass/30 backdrop-blur-sm flex items-center gap-2.5 hover:border-gold/60 transition-all duration-700 lamp-glow"
    >
      <span className="relative inline-block w-3 h-4">
        <span className="absolute left-1/2 -translate-x-1/2 top-1.5 w-[2px] h-2 bg-ink/80" />
        <span
          className={`absolute left-1/2 -translate-x-1/2 top-0 w-3 h-3 rounded-full candle-flame ${afterHours ? "animate-flicker" : "opacity-30"}`}
        />
      </span>
      <span className="text-[10px] uppercase tracking-airy text-brass/85 font-display">
        {afterHours ? "After Hours" : "Lamp"}
      </span>
    </button>
  );
}
