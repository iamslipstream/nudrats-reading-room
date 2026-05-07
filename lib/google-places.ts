export type PlaceEnrichment = {
  photoUrl: string | null;
  address: string | null;
  mapsUrl: string | null;
  rating: number | null;
  placeId: string | null;
};

const PLACE_FIELDS = [
  "places.id",
  "places.displayName",
  "places.formattedAddress",
  "places.rating",
  "places.googleMapsUri",
  "places.photos",
].join(",");

export async function enrichWithPlaces(searchHint: string): Promise<PlaceEnrichment> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    return { photoUrl: null, address: null, mapsUrl: null, rating: null, placeId: null };
  }

  try {
    const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": PLACE_FIELDS,
      },
      body: JSON.stringify({ textQuery: searchHint, pageSize: 1 }),
      // server-side, cache per query for an hour
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return { photoUrl: null, address: null, mapsUrl: null, rating: null, placeId: null };
    }

    const data = await res.json();
    const place = data?.places?.[0];
    if (!place) {
      return { photoUrl: null, address: null, mapsUrl: null, rating: null, placeId: null };
    }

    const photoName: string | undefined = place.photos?.[0]?.name;
    const photoUrl = photoName
      ? `https://places.googleapis.com/v1/${photoName}/media?maxWidthPx=900&key=${apiKey}`
      : null;

    return {
      photoUrl,
      address: place.formattedAddress ?? null,
      mapsUrl:
        place.googleMapsUri ??
        (place.id ? `https://www.google.com/maps/place/?q=place_id:${place.id}` : null),
      rating: typeof place.rating === "number" ? place.rating : null,
      placeId: place.id ?? null,
    };
  } catch {
    return { photoUrl: null, address: null, mapsUrl: null, rating: null, placeId: null };
  }
}
