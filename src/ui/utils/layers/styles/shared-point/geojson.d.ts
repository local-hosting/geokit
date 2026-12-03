/** Shared GeoJSON helpers for shared-point layer sources. */
export declare const EMPTY_GEOJSON: GeoJSON.FeatureCollection;
/** GeoJSON source with setData (MapLibre/MapTiler) */
export interface GeoJSONSourceWithSetData {
    setData?(data: GeoJSON.FeatureCollection | GeoJSON.Feature): void;
}
export declare function extractPointLngLat(geometry: unknown): {
    lng: number;
    lat: number;
} | null;
