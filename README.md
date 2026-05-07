# Nudrat's Reading Room

A small, candlelit website that finds the coziest bookshops in any European city — the kind real book lovers spend hours in. Fireplaces, sliding ladders, resident cats, rare poetry shelves.

Built with Next.js (App Router) + xAI Grok + Google Places.

---

## Quick start

```bash
pnpm install            # or: npm install
cp .env.local.example .env.local
# then paste your two API keys into .env.local
pnpm dev                # http://localhost:3000
```

### API keys

`.env.local` needs:

```
GROK_API_KEY=xai-...
GOOGLE_PLACES_API_KEY=AIza...
```

- **Grok (xAI):** <https://console.x.ai> — uses `grok-2-latest` for the curated picks.
- **Google Places:** enable **Places API (New)** at <https://console.cloud.google.com/google/maps-apis/api-list>.

The site runs without the Google key (you'll just lose photos, addresses, ratings, map links — Grok's text still shows).

---

## Add the soul (optional but recommended)

See [`ASSETS.md`](./ASSETS.md) for:
- The hero illustration prompt (drop the result into `public/hero.png`).
- A royalty-free rain + fireplace ambient track (drop into `public/ambient.mp3`).

Without these, the site uses a hand-built SVG fallback hero and streams ambience from Pixabay's CDN.

---

## Features

- 🕯️ **Candlelit dark theme** with film grain, warm vignette, and lamp-glow shadows.
- 📖 **Bookplate intro animation** — a wooden-and-amber bookplate opens like a cover the first time you land (once per session).
- 🌧️ **Rainy bookshop hero** — animated rain overlay, flickering hanging lamp.
- 🌗 **"After Hours" toggle** — switches the page to a deep midnight-blue with stronger lamp glow on every card.
- 🎵 **Ambient sound toggle** — gentle rain + fireplace, off by default (browsers block autoplay).
- ⏰ **Time-of-day greeting** that changes through the day.
- 🔎 **Curated picks** — Grok writes a "why it's cozy" tagline + atmospheric description for each shop.
- 📷 **Real photos & maps** — enriched with Google Places photos, addresses, and map links.

---

## Project layout

```
app/
  api/search/route.ts   ← /api/search?city=Paris  (Grok + Google Places)
  layout.tsx
  page.tsx              ← main page (client component)
  globals.css           ← theme tokens, animations, grain
components/
  BookplateCover.tsx    ← opening animation
  Hero.tsx              ← image + SVG fallback
  Greeting.tsx          ← time-of-day line
  SearchForm.tsx        ← input + city suggestions
  BookstoreCard.tsx
  AmbientAudio.tsx      ← mute toggle, autoplay-safe
  LampToggle.tsx        ← after-hours mode
lib/
  grok.ts               ← Grok prompt + JSON parsing
  google-places.ts      ← Places (New) text search + photo URL builder
public/
  hero.png              ← (you add — see ASSETS.md)
  ambient.mp3           ← (you add — see ASSETS.md)
```

---

## Deploy

```bash
vercel                  # link & deploy preview
vercel --prod           # production
```

Add `GROK_API_KEY` and `GOOGLE_PLACES_API_KEY` to your Vercel project env vars (Settings → Environment Variables).

---

## License

Personal project. Use freely.
