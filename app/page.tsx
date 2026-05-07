"use client";

import { useState } from "react";
import { BookplateCover } from "@/components/BookplateCover";
import { Hero } from "@/components/Hero";
import { Greeting } from "@/components/Greeting";
import { SearchForm } from "@/components/SearchForm";
import { BookstoreCard, type Bookstore } from "@/components/BookstoreCard";
import { AmbientAudio } from "@/components/AmbientAudio";
import { LampToggle } from "@/components/LampToggle";
import { Ornament } from "@/components/Ornament";
import { LoadingRitual } from "@/components/LoadingRitual";

export default function Home() {
  const [city, setCity] = useState("");
  const [results, setResults] = useState<Bookstore[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchedCity, setSearchedCity] = useState<string | null>(null);

  async function search(q: string) {
    setLoading(true);
    setError(null);
    setResults([]);
    setSearchedCity(q);
    try {
      const res = await fetch(`/api/search?city=${encodeURIComponent(q)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Something went wrong");
      setResults(data.results || []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <BookplateCover />

      {/* top-right toolbar */}
      <div className="fixed top-6 right-6 z-30 flex items-center gap-2.5">
        <AmbientAudio />
        <LampToggle />
      </div>

      <main className="relative z-10 min-h-screen max-w-6xl mx-auto px-6 sm:px-10 pt-16 sm:pt-20 pb-32">
        {/* masthead */}
        <header className="text-center mb-14 sm:mb-20 animate-fade-in">
          <p className="font-display tracking-airy text-[10px] uppercase text-brass/70">
            Ex Libris · Anno {new Date().getFullYear()}
          </p>

          <div className="mt-6 mb-3">
            <h1 className="font-script text-7xl sm:text-9xl gold-foil leading-[0.85]">
              Nudrat&rsquo;s
            </h1>
            <h2 className="font-display italic text-3xl sm:text-5xl text-paper/90 mt-2 tracking-wide">
              Reading Room
            </h2>
          </div>

          <div className="fleuron my-8 max-w-md mx-auto">
            <span className="fleuron-mark text-brass/60">❦</span>
          </div>

          <p className="font-serif italic text-paper/65 text-lg sm:text-xl max-w-xl mx-auto leading-relaxed">
            A small, candlelit guide
            <br className="sm:hidden" /> to the most romantic bookshops in Europe —
            <br />
            <span className="text-brass/80">fireplaces, sliding ladders, the smell of old paper.</span>
          </p>
        </header>

        {/* hero illustration */}
        <div className="mb-16 sm:mb-20">
          <Hero />
        </div>

        <Ornament mark="❦" />

        {/* greeting + search */}
        <section className="space-y-10 mb-16">
          <Greeting />
          <SearchForm city={city} setCity={setCity} onSubmit={search} loading={loading} />
        </section>

        {/* loading — theatrical ritual */}
        {loading && searchedCity && <LoadingRitual city={searchedCity} />}

        {/* error */}
        {error && (
          <div className="text-center py-16">
            <p className="font-serif italic text-rose/85 bg-oxblood/15 inline-block px-6 py-4 rounded-lg border border-oxblood/40">
              The bookseller has stepped out for tea.
              <br />
              <span className="text-rose/55 text-sm">({error})</span>
            </p>
          </div>
        )}

        {/* results */}
        {!loading && results.length > 0 && (
          <section className="animate-fade-in">
            <Ornament mark="✦" />
            <div className="text-center mb-12">
              <p className="font-display tracking-airy text-[10px] uppercase text-brass/70 mb-2">
                Volume I
              </p>
              <h3 className="font-display italic text-3xl sm:text-4xl text-paper">
                {results.length} cozy corners in <span className="text-brass">{searchedCity}</span>
              </h3>
            </div>
            <div className="grid gap-8 sm:gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((store, i) => (
                <BookstoreCard key={`${store.name}-${i}`} store={store} index={i} />
              ))}
            </div>
          </section>
        )}

        {/* idle */}
        {!loading && results.length === 0 && !error && (
          <div className="text-center py-12">
            <p className="font-serif italic text-paper/45 max-w-lg mx-auto text-lg leading-relaxed">
              Type a city above. We&rsquo;ll find the shops with sliding ladders,
              <br className="hidden sm:inline" /> fireplaces, and resident cats curled on the philosophy shelf.
            </p>
          </div>
        )}

        {/* footer */}
        <footer className="mt-32 pt-12 border-t border-brass/15 text-center space-y-3">
          <div className="fleuron mb-6 max-w-xs mx-auto">
            <span className="fleuron-mark text-brass/40">❦</span>
          </div>
          <p className="font-serif italic text-paper/50 text-base leading-relaxed">
            &ldquo;A room without books is like a body without a soul.&rdquo;
          </p>
          <p className="font-display tracking-widest text-[10px] uppercase text-brass/50">
            — Cicero —
          </p>
          <p className="font-serif italic text-paper/30 text-xs pt-6">
            Curated by candlelight · {new Date().getFullYear()}
          </p>
        </footer>
      </main>
    </>
  );
}
