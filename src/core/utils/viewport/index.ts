import type { Feature, FeatureCollection, Point } from 'geojson';

export type ViewportBounds = {
  west: number;
  south: number;
  east: number;
  north: number;
};

function finiteBounds(record: Record<string, unknown>): ViewportBounds | null {
  const { west, south, east, north } = record;
  if (
    typeof west !== 'number' ||
    typeof south !== 'number' ||
    typeof east !== 'number' ||
    typeof north !== 'number' ||
    ![west, south, east, north].every(Number.isFinite)
  ) {
    return null;
  }
  return { west, south, east, north };
}

function boundsFromGetters(value: object): ViewportBounds | null {
  const candidate = value as {
    getWest?: () => unknown;
    getSouth?: () => unknown;
    getEast?: () => unknown;
    getNorth?: () => unknown;
  };
  if (
    typeof candidate.getWest !== 'function' ||
    typeof candidate.getSouth !== 'function' ||
    typeof candidate.getEast !== 'function' ||
    typeof candidate.getNorth !== 'function'
  ) {
    return null;
  }
  return finiteBounds({
    west: candidate.getWest(),
    south: candidate.getSouth(),
    east: candidate.getEast(),
    north: candidate.getNorth(),
  });
}

function boundsFromCornerGetters(value: object): ViewportBounds | null {
  const candidate = value as {
    getNorthEast?: () => { lat?: unknown; lng?: unknown };
    getSouthWest?: () => { lat?: unknown; lng?: unknown };
  };
  if (typeof candidate.getNorthEast !== 'function' || typeof candidate.getSouthWest !== 'function') {
    return null;
  }
  const northEast = candidate.getNorthEast();
  const southWest = candidate.getSouthWest();
  return finiteBounds({
    west: southWest.lng,
    south: southWest.lat,
    east: northEast.lng,
    north: northEast.lat,
  });
}

export function readViewportBounds(source: unknown): ViewportBounds | null {
  if (!source || typeof source !== 'object') return null;

  const cornerBounds = boundsFromCornerGetters(source);
  if (cornerBounds) return cornerBounds;

  const direct = boundsFromGetters(source) ?? finiteBounds(source as Record<string, unknown>);
  if (direct) return direct;

  const record = source as {
    bounds?: unknown;
    getBounds?: () => unknown;
    getMap?: () => unknown;
    map?: unknown;
  };
  if ('bounds' in record) {
    const nested = readViewportBounds(record.bounds);
    if (nested) return nested;
  }
  if (typeof record.getBounds === 'function') {
    const nested = readViewportBounds(record.getBounds());
    if (nested) return nested;
  }
  if (typeof record.getMap === 'function') {
    const nested = readViewportBounds(record.getMap());
    if (nested) return nested;
  }
  if ('map' in record) {
    const nested = readViewportBounds(record.map);
    if (nested) return nested;
  }
  return null;
}

export function longitudeInViewport(
  longitude: number,
  west: number,
  east: number,
): boolean {
  if (west <= east) return longitude >= west && longitude <= east;
  return longitude >= west || longitude <= east;
}

export function pointsInViewport(
  collection: FeatureCollection<Point>,
  bounds: ViewportBounds,
): Feature<Point>[] {
  return collection.features.filter((feature) => {
    if (feature.geometry?.type !== 'Point') return false;
    const [lng, lat] = feature.geometry.coordinates;
    if (!Number.isFinite(lng) || !Number.isFinite(lat)) return false;
    return (
      longitudeInViewport(lng, bounds.west, bounds.east) &&
      lat >= bounds.south &&
      lat <= bounds.north
    );
  });
}
