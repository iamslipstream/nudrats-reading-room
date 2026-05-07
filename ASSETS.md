# Assets to add

The site works without these (it falls back to an SVG hero and a CDN ambience track), but it gets *much* more atmospheric once you drop them in.

---

## 1. Hero illustration → `public/hero.png`

A cross-section of a candlelit bookshop, rain on the window outside.
**Aspect ratio:** 16:9 (e.g. 1792×1008 or 2048×1152). Save as `public/hero.png`.

### Prompt (works in Midjourney, DALL·E 3, Flux, ChatGPT image gen, etc.)

> Cross-section illustration of a tiny cozy European bookshop at night, viewed from outside through a tall arched window streaked with rain. Warm amber lamplight glowing from inside, contrasted against the cold deep blue of a rainy evening street. Inside: floor-to-ceiling wooden bookshelves crammed with old leather-bound books, a tall sliding brass library ladder, a small stone fireplace with crackling orange flames, a vintage tufted leather armchair with a folded tartan blanket and an open book on it, a low side-table with a cup of tea steaming, a hanging brass lantern with a flickering candle, a sleeping ginger cat curled on a stack of books, dust motes drifting in the lamp glow, hand-painted wooden sign above the door. Style: warm storybook illustration, painterly, slightly textured like watercolor and gouache, in the spirit of Studio Ghibli interiors and old children's book endpapers. Cinematic lighting, deep shadows, candlelit color palette of amber, ember orange, deep midnight blue, walnut brown, cream paper. Cozy, intimate, wistful, magical. No people. 16:9 widescreen.

**Negative / avoid:** photorealism, text in the image, modern electronics, harsh light, neon, anime characters, people.

### Quick tips
- If using Midjourney: append `--ar 16:9 --style raw --v 6.1`.
- If it comes out too dark, ask for "evening but well-lit interior, lamplight clearly visible from outside."
- If it comes out too cartoonish, ask for "painterly illustrated, not cartoon."

---

## 2. Ambient soundtrack → `public/ambient.mp3`

A loopable rain + crackling fire ambience, ideally 2–5 minutes, mp3, ~128 kbps.

### Free sources (royalty-free, no attribution required for these libraries)

1. **Pixabay Music** — search "rain fireplace" or "cozy bookshop": <https://pixabay.com/music/search/rain%20fireplace/>
2. **Pixabay Sound Effects** — "rain fireplace ambience": <https://pixabay.com/sound-effects/search/rain%20fireplace/>
3. **Freesound.org** (CC0 filter): <https://freesound.org/search/?q=rain+fireplace&f=license:%22Creative+Commons+0%22>
4. **YouTube Audio Library**: <https://studio.youtube.com/channel/UC/music> — search "rain", "ambient".

Pick something **gentle** (no thunder, no music with melody). Save as `public/ambient.mp3`.

> The site already has a fallback: if `public/ambient.mp3` is missing, it streams a free Pixabay rain track from their CDN. So this is only needed if you want full control / offline.

---

## 3. (Optional) Favicon → `app/icon.png`

A small (32×32 or 64×64) icon — a tiny candle, or the spine of a book, on a dark background.
Next.js auto-detects `app/icon.png` and `app/apple-icon.png`.
