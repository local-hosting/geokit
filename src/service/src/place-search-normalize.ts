import type { PlaceSearchResult } from './services/types';

export type NormalizedPlaceSearchResult = PlaceSearchResult & {
  identity: string;
  providerName?: string;
};

export function placeSearchIdentity(result: PlaceSearchResult): string {
  if (result.id) return result.id;
  const [lng, lat] = result.location;
  return `${result.name.trim().toLowerCase()}\u001f${lng.toFixed(6)}\u001f${lat.toFixed(6)}`;
}

export function normalizePlaceSearchResults(
  results: readonly PlaceSearchResult[],
  providerName?: string,
): NormalizedPlaceSearchResult[] {
  const byIdentity = new Map<string, NormalizedPlaceSearchResult>();
  for (const result of results) {
    const identity = placeSearchIdentity(result);
    const existing = byIdentity.get(identity);
    if (!existing) {
      byIdentity.set(identity, { ...result, identity, providerName });
      continue;
    }
    if (
      (result.distance ?? Number.POSITIVE_INFINITY) <
      (existing.distance ?? Number.POSITIVE_INFINITY)
    ) {
      byIdentity.set(identity, { ...existing, ...result, identity, providerName });
    }
  }
  return [...byIdentity.values()].sort((a, b) => {
    const distanceA = a.distance ?? Number.POSITIVE_INFINITY;
    const distanceB = b.distance ?? Number.POSITIVE_INFINITY;
    if (distanceA !== distanceB) return distanceA - distanceB;
    const ratingA = a.rating ?? 0;
    const ratingB = b.rating ?? 0;
    return ratingB - ratingA;
  });
}
