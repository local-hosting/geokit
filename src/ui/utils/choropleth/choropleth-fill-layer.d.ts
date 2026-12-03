/**
 * Generic choropleth fill layer lifecycle (create / remove / visibility).
 */
import type { FeatureCollection } from 'geojson';
export interface ChoroplethFillLayerSpec {
    sourceId: string;
    fillLayerId: string;
    sourceOptions?: Record<string, unknown>;
    fillColor: unknown;
    fillOpacity: unknown;
    fillOutlineColor?: unknown;
    fillAntialiasOptions?: () => Record<string, unknown>;
}
export interface ChoroplethFillLayerMap {
    getLayer?(id: string): unknown;
    getSource?(id: string): unknown;
    addSource?(id: string, spec: Record<string, unknown>): void;
    addLayer?(layer: Record<string, unknown>, before?: string): void;
    removeLayer?(id: string): void;
    removeSource?(id: string): void;
    setPaintProperty?(layer: string, prop: string, value: unknown): void;
}
export declare function createChoroplethFillLayer(map: ChoroplethFillLayerMap, geojson: FeatureCollection, spec: ChoroplethFillLayerSpec, beforeLayerId?: string): void;
export declare function removeChoroplethFillLayer(map: ChoroplethFillLayerMap, spec: Pick<ChoroplethFillLayerSpec, 'sourceId' | 'fillLayerId'>): void;
export type ChoroplethGeoJsonSource = {
    setData?: (data: FeatureCollection) => void;
};
export declare function updateChoroplethFillLayerData(map: ChoroplethFillLayerMap, spec: Pick<ChoroplethFillLayerSpec, 'sourceId'>, geojson: FeatureCollection): boolean;
export declare function setChoroplethFillVisibility(map: ChoroplethFillLayerMap, spec: Pick<ChoroplethFillLayerSpec, 'fillLayerId' | 'fillOpacity'>, visible: boolean, hiddenOpacity?: unknown): void;
