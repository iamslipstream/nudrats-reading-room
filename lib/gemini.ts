export type CozyPick = {
  name: string;
  city: string;
  country: string;
  neighbourhood: string; // suburb / district / nearby town
  cozyTagline: string;
  description: string;
  searchHint: string; // "Name, Neighbourhood, City" — fed to Google Places
};

const SYSTEM_PROMPT = `You are a deeply knowledgeable European bookshop curator with the soul of a poet. You know the small, lamplit places — shops with fireplaces, sliding ladders, resident cats, courtyards, jazz on a turntable, rare poetry shelves, owners who read every spine.

You will be given a city. Return 8 truly cozy, character-rich, independently-run bookshops in or near that city — the ones real book lovers spend hours in. Avoid sterile chains and tourist traps unless they have genuine soul.

CRITICAL — geographic spread:
- Do NOT cluster all picks in the historic city center.
- Include shops from a mix of central districts AND outlying neighbourhoods, suburbs, and nearby towns within roughly 30–45 minutes by train, tram, or car.
- For Paris, that means picks from arrondissements 1–20 AND from nearby suburbs like Vincennes, Montreuil, Saint-Cloud, Versailles.
- For Lisbon: Lisbon proper AND Cascais, Sintra, Almada, Belém, Alfama, Príncipe Real.
- For London: Central AND Hampstead, Hackney, Brixton, Greenwich, Richmond, etc.
- Apply the same logic to any city: at least 3 of the 8 should be outside the immediate historic core.

For each pick, provide a "neighbourhood" — the specific district, suburb, or nearby town the shop sits in (e.g. "Montmartre", "Hampstead", "Schwabing", "Cascais"). This is REQUIRED.

For each, also give a short, sensory "why it's cozy" tagline (max 14 words, no clichés like "hidden gem"), then a 2-sentence description capturing the specific atmosphere — a smell, a sound, an object, a corner.

The "searchHint" should be in the form "Name, Neighbourhood, City" so a maps lookup finds the right place.

Respond with ONLY valid JSON, no prose.`;

const RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    picks: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          name: { type: "STRING" },
          city: { type: "STRING" },
          country: { type: "STRING" },
          neighbourhood: { type: "STRING" },
          cozyTagline: { type: "STRING" },
          description: { type: "STRING" },
          searchHint: { type: "STRING" },
        },
        required: ["name", "city", "country", "neighbourhood", "cozyTagline", "description", "searchHint"],
      },
    },
  },
  required: ["picks"],
};

export async function getCozyPicks(city: string): Promise<CozyPick[]> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY is not set");

  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents: [{ role: "user", parts: [{ text: `City: ${city}` }] }],
      generationConfig: {
        temperature: 0.7,
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
      },
    }),
  });

  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(`Gemini API error ${res.status}: ${txt.slice(0, 300)}`);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
  const parsed = JSON.parse(text);
  const picks = Array.isArray(parsed?.picks) ? parsed.picks : [];

  return picks
    .map((p: Partial<CozyPick>) => ({
      name: String(p.name ?? "").trim(),
      city: String(p.city ?? city).trim(),
      country: String(p.country ?? "").trim(),
      neighbourhood: String(p.neighbourhood ?? "").trim(),
      cozyTagline: String(p.cozyTagline ?? "").trim(),
      description: String(p.description ?? "").trim(),
      searchHint: String(p.searchHint ?? `${p.name}, ${p.neighbourhood ?? ""}, ${city}`).trim(),
    }))
    .filter((p: CozyPick) => p.name.length > 0);
}
