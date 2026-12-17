import { GBP_MAP_DIRECTIONS_URL } from "./location";

export interface GoogleReviewItem {
  authorName: string;
  authorPhoto?: string;
  authorUri?: string;
  rating: number;
  relativeTime: string;
  text: string;
}

export interface GoogleReviewsSummary {
  configured: boolean;
  rating: number | null;
  totalReviews: number | null;
  googleMapsUri: string;
  writeReviewUri: string;
  reviews: GoogleReviewItem[];
}

const DEFAULT_GBP_QUERY = "Edwin Kibira Isuzu Sales, Enterprise Road, Nairobi";

async function resolvePlaceId(apiKey: string): Promise<string | null> {
  if (process.env.GOOGLE_PLACE_ID) {
    return process.env.GOOGLE_PLACE_ID.trim();
  }

  try {
    const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "places.id",
      },
      body: JSON.stringify({
        textQuery: process.env.GOOGLE_PLACE_QUERY || DEFAULT_GBP_QUERY,
      }),
      next: { revalidate: 86400 },
    });

    if (!res.ok) return null;
    const data = await res.json();
    return data?.places?.[0]?.id || null;
  } catch {
    return null;
  }
}

export async function getSyncedGoogleReviews(): Promise<GoogleReviewsSummary> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const explicitPlaceId = process.env.GOOGLE_PLACE_ID?.trim();
  const defaultSummary: GoogleReviewsSummary = {
    configured: false,
    rating: null,
    totalReviews: null,
    googleMapsUri: GBP_MAP_DIRECTIONS_URL,
    writeReviewUri: explicitPlaceId
      ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(explicitPlaceId)}`
      : GBP_MAP_DIRECTIONS_URL,
    reviews: [],
  };

  if (!apiKey) {
    return defaultSummary;
  }

  const placeId = await resolvePlaceId(apiKey);
  if (!placeId) {
    return defaultSummary;
  }

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "id,rating,userRatingCount,googleMapsUri,reviews",
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      return defaultSummary;
    }

    const data = await res.json();
    const rawReviews = Array.isArray(data?.reviews) ? data.reviews : [];

    const reviews: GoogleReviewItem[] = rawReviews
      .filter((r: { text?: { text?: string }; originalText?: { text?: string } }) =>
        Boolean(r?.text?.text || r?.originalText?.text)
      )
      .slice(0, 3)
      .map(
        (r: {
          authorAttribution?: {
            displayName?: string;
            photoUri?: string;
            uri?: string;
          };
          rating?: number;
          relativePublishTimeDescription?: string;
          text?: { text?: string };
          originalText?: { text?: string };
        }) => ({
          authorName: r.authorAttribution?.displayName || "Verified Google Reviewer",
          authorPhoto: r.authorAttribution?.photoUri,
          authorUri: r.authorAttribution?.uri,
          rating: typeof r.rating === "number" ? r.rating : 5,
          relativeTime: r.relativePublishTimeDescription || "Google Review",
          text: (r.text?.text || r.originalText?.text || "").trim(),
        })
      );

    return {
      configured: true,
      rating: typeof data?.rating === "number" ? data.rating : null,
      totalReviews:
        typeof data?.userRatingCount === "number" ? data.userRatingCount : null,
      googleMapsUri: data?.googleMapsUri || GBP_MAP_DIRECTIONS_URL,
      writeReviewUri: `https://search.google.com/local/writereview?placeid=${encodeURIComponent(
        data?.id || placeId
      )}`,
      reviews,
    };
  } catch {
    return defaultSummary;
  }
}
