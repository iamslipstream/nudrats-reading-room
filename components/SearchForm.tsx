"use client";

import { FormEvent } from "react";

const SUGGESTIONS = ["Paris", "Lisbon", "Edinburgh", "Vienna", "Prague", "Amsterdam", "Florence", "Krakow"];

export function SearchForm({
  city,
  setCity,
  onSubmit,
  loading,
}: {
  city: string;
  setCity: (s: string) => void;
  onSubmit: (city: string) => void;
  loading: boolean;
}) {
  function handle(e: FormEvent) {
    e.preventDefault();
    if (city.trim()) onSubmit(city.trim());
  }

  return (
    <form onSubmit={handle} className="w-full max-w-2xl mx-auto">
      <label className="block text-center font-display italic text-brass/70 text-sm mb-4 tracking-wide">
        where shall we wander tonight?
      </label>

      <div className="relative lamp-glow rounded-full bg-ink/70 backdrop-blur-sm border border-brass/30 group transition-all duration-700 hover:border-brass/60">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="a city in Europe…"
          className="w-full bg-transparent text-paper text-xl font-serif italic px-8 py-6 pr-40 rounded-full focus:outline-none focus:ring-1 focus:ring-brass/40"
          aria-label="City"
        />
        <button
          type="submit"
          disabled={loading || !city.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 px-7 py-3 rounded-full bg-gradient-to-b from-brass to-brass-soft text-ink font-display tracking-widest text-xs uppercase disabled:opacity-50 transition-all duration-500 hover:from-gold hover:to-brass shadow-[0_4px_20px_-4px_rgba(212,184,122,0.5)]"
        >
          {loading ? "Lighting candles…" : "Wander in"}
        </button>
      </div>

      <div className="mt-6 flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-xs text-paper/45 font-serif italic">
        <span>or step into</span>
        {SUGGESTIONS.map((s, i) => (
          <span key={s} className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setCity(s);
                onSubmit(s);
              }}
              className="text-brass/80 hover:text-gold transition tracking-wide"
            >
              {s}
            </button>
            {i < SUGGESTIONS.length - 1 && <span className="text-brass/30">·</span>}
          </span>
        ))}
      </div>
    </form>
  );
}
