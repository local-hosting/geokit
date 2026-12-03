import type { Feature, FeatureCollection, Point } from 'geojson';

const GEOJSON_TYPES = new Set([
  'Feature',
  'FeatureCollection',
  'Point',
  'MultiPoint',
  'LineString',
  'MultiLineString',
  'Polygon',
  'MultiPolygon',
  'GeometryCollection',
]);

export function isGeoJsonValue(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false;
  const type = (value as { type?: unknown }).type;
  return typeof type === 'string' && GEOJSON_TYPES.has(type);
}

export function parseGeoJsonText(text: string): unknown | null {
  try {
    const parsed = JSON.parse(text) as unknown;
    return isGeoJsonValue(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export type PointFeatureIdOptions = {
  idKeys?: readonly string[];
  fallbackPrefix?: string;
};

export type PointFeatureStyleOptions = {
  colorKeys?: readonly string[];
};

export function enumeratePointGeoJsonFeatures(input: unknown): unknown[] {
  if (!input || typeof input !== 'object') return [];
  const value = input as { type?: unknown; features?: unknown; coordinates?: unknown };
  if (value.type === 'FeatureCollection' && Array.isArray(value.features)) {
    return value.features;
  }
  if (value.type === 'Feature') return [value];
  if (value.type === 'Point' && 'coordinates' in value) {
    return [{ type: 'Feature', properties: {}, geometry: value }];
  }
  return [];
}

export function readPointFeatureId(
  properties: Record<string, unknown>,
  featureId: Feature['id'],
  index: number,
  options: PointFeatureIdOptions = {},
): string {
  const idKeys = options.idKeys ?? ['slug', 'id', 'placeId', 'resourceId'];
  for (const key of idKeys) {
    const value = properties[key];
    if (value != null && String(value).trim()) return String(value).trim();
  }
  if (featureId != null && String(featureId).trim()) return String(featureId).trim();
  return `${options.fallbackPrefix ?? 'point'}-${index}`;
}

export function readPointFeaturePaintColor(
  properties: Record<string, unknown>,
  options: PointFeatureStyleOptions = {},
): string | undefined {
  const keys = options.colorKeys ?? ['_color', 'color', 'marker-color'];
  for (const key of keys) {
    const value = properties[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return undefined;
}

export function normalizePointGeoJson(
  input: unknown,
  idOptions: PointFeatureIdOptions = {},
  styleOptions: PointFeatureStyleOptions = {},
): FeatureCollection<Point> {
  const features: Feature<Point>[] = [];
  for (const raw of enumeratePointGeoJsonFeatures(input)) {
    if (!raw || typeof raw !== 'object') continue;
    const feature = raw as Feature;
    const geometry = feature.geometry;
    if (!geometry || geometry.type !== 'Point' || !Array.isArray(geometry.coordinates)) continue;
    const lng = Number(geometry.coordinates[0]);
    const lat = Number(geometry.coordinates[1]);
    if (!Number.isFinite(lng) || !Number.isFinite(lat)) continue;
    if (lng < -180 || lng > 180 || lat < -90 || lat > 90) continue;

    const properties = { ...(feature.properties ?? {}) };
    const id = readPointFeatureId(properties, feature.id, features.length, idOptions);
    properties.placeId = id;
    const paintColor = readPointFeaturePaintColor(properties, styleOptions);
    if (paintColor) properties._color = paintColor;
    features.push({
      type: 'Feature',
      id,
      geometry: { type: 'Point', coordinates: [lng, lat] },
      properties,
    });
  }
  return { type: 'FeatureCollection', features };
}
