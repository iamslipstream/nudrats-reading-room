"use client";

import { useEffect, useState } from "react";

function greetingFor(date: Date): { line: string; mood: string } {
  const h = date.getHours();
  if (h < 5) return { line: "Up late", mood: "the city is asleep — only the lamps are still burning." };
  if (h < 11) return { line: "Good morning", mood: "the kettle is on. Where shall we wander first?" };
  if (h < 14) return { line: "Good afternoon", mood: "a perfect hour to slip into a bookshop and lose an hour." };
  if (h < 18) return { line: "Good afternoon", mood: "the light is going golden. Find somewhere to sit a while." };
  if (h < 22) return { line: "Good evening", mood: "the fires are lit, and the shelves are waiting for you." };
  return { line: "Good night", mood: "the best shops keep their lamps on for the late readers." };
}

export function Greeting() {
  const [g, setG] = useState<{ line: string; mood: string } | null>(null);

  useEffect(() => {
    setG(greetingFor(new Date()));
  }, []);

  if (!g) return <div className="h-16" />;

  return (
    <div className="text-center space-y-2 animate-fade-in-up">
      <p className="font-display tracking-airy text-brass/80 text-[10px] uppercase">{g.line}</p>
      <p className="font-serif italic text-paper/65 text-lg sm:text-xl">{g.mood}</p>
    </div>
  );
}
