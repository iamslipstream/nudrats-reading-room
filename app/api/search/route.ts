import { NextRequest, NextResponse } from "next/server";
import { getCozyPicks } from "@/lib/gemini";
import { enrichWithPlaces } from "@/lib/google-places";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const city = req.nextUrl.searchParams.get("city")?.trim();
  if (!city) {
    return NextResponse.json({ error: "Missing ?city" }, { status: 400 });
  }

  try {
    const picks = await getCozyPicks(city);

    const enriched = await Promise.all(
      picks.map(async (p) => {
        const places = await enrichWithPlaces(p.searchHint || `${p.name}, ${city}`);
        return { ...p, ...places };
      })
    );

    return NextResponse.json({ city, results: enriched });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
