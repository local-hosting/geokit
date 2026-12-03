/**
 * Boundary outline presets — county, state, city share one fill+line stack.
 */
import { applyBoundaryOutlineLinePaint, removeBoundaryOutlineLayer, type BoundaryOutlineLayerConfig } from './boundary-outline-layer';
import { type BoundaryMapLike } from './boundary-map';
export type BoundaryOutlinePresetKind = 'county' | 'state' | 'city' | 'zip';
export type BoundaryOutlinePresetOps = {
    add: (map: BoundaryMapLike, features: GeoJSON.FeatureCollection, config: BoundaryOutlineLayerConfig, beforeLayerId?: string) => void;
    applyPaint: typeof applyBoundaryOutlineLinePaint;
    remove: typeof removeBoundaryOutlineLayer;
};
export type BoundaryOutlineBoundaryConfig = BoundaryOutlineLayerConfig;
export declare function boundaryOutlinePresetConfig(kind: BoundaryOutlinePresetKind, config: BoundaryOutlineLayerConfig): BoundaryOutlineLayerConfig;
export declare function boundaryOutlinePreset(kind: BoundaryOutlinePresetKind): BoundaryOutlinePresetOps;
export declare function addBoundaryOutlineForPreset(kind: BoundaryOutlinePresetKind, map: BoundaryMapLike | null | undefined, polygons: GeoJSON.FeatureCollection, config: BoundaryOutlineLayerConfig, beforeLayerId?: string): GeoJSON.FeatureCollection;
export declare function refreshBoundaryOutlineForPreset(map: BoundaryMapLike | null | undefined, polygons: GeoJSON.FeatureCollection, config: Pick<BoundaryOutlineLayerConfig, 'polygonSourceId' | 'lineSourceId'>, options?: {
    fallbackToInput?: boolean;
}): GeoJSON.FeatureCollection | null;
export declare function setCityLineOpacity(map: BoundaryMapLike | null | undefined, lineLayerId: string, opacity: number): void;
export declare function ensureCityBoundaries(map: BoundaryMapLike | null | undefined, cities: GeoJSON.FeatureCollection, config: BoundaryOutlineLayerConfig, beforeLayerId?: string, lineOpacity?: number): GeoJSON.FeatureCollection;
export type CountyBoundaryConfig = BoundaryOutlineBoundaryConfig;
export type StateBoundaryConfig = BoundaryOutlineBoundaryConfig;
export type CityBoundaryConfig = BoundaryOutlineBoundaryConfig;
export declare const applyCountyLinePaint: typeof applyBoundaryOutlineLinePaint;
export declare const applyStateLinePaint: typeof applyBoundaryOutlineLinePaint;
export declare const applyCityLinePaint: typeof applyBoundaryOutlineLinePaint;
export declare const removeCountyBoundaries: typeof removeBoundaryOutlineLayer;
export declare const removeStateBoundaries: typeof removeBoundaryOutlineLayer;
export declare const removeCityBoundaries: typeof removeBoundaryOutlineLayer;
export declare const addCountyBoundaries: (map: BoundaryMapLike | null | undefined, counties: GeoJSON.FeatureCollection, config: CountyBoundaryConfig, beforeLayerId?: string) => import("geojson").FeatureCollection<import("geojson").Geometry, import("geojson").GeoJsonProperties>;
export declare const addStateBoundaries: (map: BoundaryMapLike | null | undefined, states: GeoJSON.FeatureCollection, config: StateBoundaryConfig, beforeLayerId?: string) => import("geojson").FeatureCollection<import("geojson").Geometry, import("geojson").GeoJsonProperties>;
export declare const refreshCountyBoundaries: (map: BoundaryMapLike | null | undefined, counties: GeoJSON.FeatureCollection, config: Pick<CountyBoundaryConfig, "polygonSourceId" | "lineSourceId">) => import("geojson").FeatureCollection<import("geojson").Geometry, import("geojson").GeoJsonProperties> | null;
export declare const refreshStateBoundaries: (map: BoundaryMapLike | null | undefined, counties: GeoJSON.FeatureCollection, config: Pick<CountyBoundaryConfig, "polygonSourceId" | "lineSourceId">) => import("geojson").FeatureCollection<import("geojson").Geometry, import("geojson").GeoJsonProperties> | null;
export declare const refreshCityBoundaries: (map: BoundaryMapLike | null | undefined, cities: GeoJSON.FeatureCollection, config: Pick<CityBoundaryConfig, "polygonSourceId" | "lineSourceId">) => import("geojson").FeatureCollection<import("geojson").Geometry, import("geojson").GeoJsonProperties>;
export * from './boundary-outline-layer';
export type { BoundaryOutlineLayerConfig } from './boundary-outline-layer';
