/**
 * Cached GeoJSON point feature builders for shared point layers.
 */
import type { Feature, FeatureCollection, Point } from 'geojson';
import { type EnrichPointWithDmaOptions } from './point-dma';
export interface PointGeometry {
    type: 'Point';
    coordinates: [number, number];
}
export type CachedPointFeature = Feature<Point, Record<string, unknown>>;
export interface BuildCachedPointFeaturesOptions<T> {
    items: T[];
    getFeatureId: (item: T) => string | undefined;
    getGeometry: (item: T) => PointGeometry | null;
    getProperties: (item: T) => Record<string, unknown>;
    /** When true, reuse the cached feature object for this item. */
    isCacheValid?: (cached: CachedPointFeature, item: T, properties: Record<string, unknown>) => boolean;
    /** Called when reusing a cached feature (e.g. refresh a normalized property). */
    onCacheHit?: (cached: CachedPointFeature, item: T) => void;
    /** Add Nielsen DMA + macro-region from coordinates when crosswalk is loaded. */
    enrichWithDma?: boolean | EnrichPointWithDmaOptions;
    /** Post-process properties after DMA enrichment (e.g. derive paint color). */
    finalizeProperties?: (item: T, properties: Record<string, unknown>, geometry: PointGeometry) => Record<string, unknown>;
}
export interface CachedPointFeatureBuilderOptions {
    maxCacheSize?: number;
}
/**
 * Normalize Point geometry coordinates to [lng, lat] numbers.
 */
export declare function normalizePointCoordinates(feature: {
    geometry?: unknown;
} | null | undefined): PointGeometry | null;
/**
 * Build a FeatureCollection while reusing cached feature objects keyed by id.
 * Reduces GC pressure when updating large point sets frequently.
 */
export declare class CachedPointFeatureBuilder {
    private readonly cache;
    private readonly maxCacheSize;
    constructor(options?: CachedPointFeatureBuilderOptions);
    build<T>(options: BuildCachedPointFeaturesOptions<T>): FeatureCollection<Point>;
    getCached(featureId: string): CachedPointFeature | undefined;
    /** Set a property on a cached feature; pass null to delete the key. */
    updateCachedProperty(featureId: string, key: string, value: unknown | null): void;
    clear(): void;
    private pruneCache;
}
