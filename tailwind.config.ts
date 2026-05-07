import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0e0a07",
        "ink-deep": "#050302",
        paper: "#f1e6cf",
        parchment: "#f1e6cf",
        brass: "#c9a36b",
        "brass-soft": "#a88752",
        gold: "#d4b87a",
        champagne: "#e8d5b4",
        oxblood: "#6b1f2a",
        wine: "#8a2a3a",
        rose: "#c8849a",
        ember: "#d49858",
        lamp: "#ffe1a3",
        midnight: "#0c0a1d",
        moss: "#3a4a3a",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "serif"],
        display: ["var(--font-playfair)", "Playfair Display", "serif"],
        script: ["var(--font-italianno)", "Italianno", "cursive"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.4em",
        airy: "0.6em",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1", filter: "brightness(1)" },
          "45%": { opacity: "0.92", filter: "brightness(1.08)" },
          "55%": { opacity: "0.97", filter: "brightness(0.94)" },
          "70%": { opacity: "0.88", filter: "brightness(1.12)" },
        },
        "open-cover": {
          "0%": { transform: "perspective(1800px) rotateY(0deg)", boxShadow: "0 30px 100px rgba(0,0,0,0.7)" },
          "100%": { transform: "perspective(1800px) rotateY(-160deg)", boxShadow: "0 0 0 rgba(0,0,0,0)" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        rain: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "20px 200px" },
        },
        breathe: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.9" },
          "50%": { transform: "scale(1.02)", opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        smoke: {
          "0%": { transform: "translateY(0) translateX(0) scale(1)", opacity: "0" },
          "20%": { opacity: "0.4" },
          "100%": { transform: "translateY(-40px) translateX(8px) scale(2.2)", opacity: "0" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.1)" },
        },
        "narrative-fade": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "15%, 85%": { opacity: "1", transform: "translateY(0)" },
          "100%": { opacity: "0", transform: "translateY(-8px)" },
        },
      },
      animation: {
        flicker: "flicker 3.5s ease-in-out infinite",
        "open-cover": "open-cover 2.2s cubic-bezier(.7,.05,.3,1) forwards",
        "fade-in-up": "fade-in-up 1.1s cubic-bezier(.2,.7,.3,1) both",
        "fade-in": "fade-in 1.4s ease-out both",
        rain: "rain 1.2s linear infinite",
        breathe: "breathe 8s ease-in-out infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
        smoke: "smoke 4s ease-out infinite",
        "glow-pulse": "glow-pulse 4s ease-in-out infinite",
        "narrative-fade": "narrative-fade 2.4s ease-in-out both",
      },
    },
  },
  plugins: [],
} satisfies Config;
