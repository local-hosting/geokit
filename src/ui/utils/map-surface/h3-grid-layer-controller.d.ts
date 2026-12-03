/**
 * Imperative H3 hex grid layer — GeoJSON source + fill (+ optional line).
 */
import type { FeatureCollection, Polygon } from 'geojson';
export type H3GridLayerMap = {
    getSource?(id: string): {
        setData?: (data: FeatureCollection) => void;
    } | undefined;
    addSource?(id: string, spec: Record<string, unknown>): void;
    getLayer?(id: string): unknown;
    addLayer?(layer: Record<string, unknown>, before?: string): void;
    removeLayer?(id: string): void;
    removeSource?(id: string): void;
    setPaintProperty?(layerId: string, property: string, value: unknown): void;
    on?(event: string, layerOrHandler: string | ((...args: unknown[]) => void), handler?: (...args: unknown[]) => void): void;
    off?(event: string, layerOrHandler: string | ((...args: unknown[]) => void), handler?: (...args: unknown[]) => void): void;
    getCanvas?: () => HTMLCanvasElement;
};
export type H3GridLayerPaintSpec = {
    sourceId: string;
    fillLayerId: string;
    lineLayerId?: string;
    emptyCollection?: FeatureCollection<Polygon>;
    fillLayer: Record<string, unknown>;
    lineLayer?: Record<string, unknown>;
    resolveInsertBefore?: (map: H3GridLayerMap) => string | undefined;
    /** Remove legacy layer ids on ensure (e.g. after paint migration). */
    legacyLayerIds?: readonly string[];
};
export declare function createH3GridLayerController(spec: H3GridLayerPaintSpec): {
    spec: H3GridLayerPaintSpec;
    ensureLayers: (map: H3GridLayerMap) => void;
    setData: (map: H3GridLayerMap, data: FeatureCollection) => void;
    removeLayers: (map: H3GridLayerMap | null | undefined) => void;
    bindHoverOpacity: (map: H3GridLayerMap, hoverOpacity: number, idleOpacity?: unknown) => () => void;
    bindClick: (map: H3GridLayerMap, handler: (event: unknown) => void) => () => void;
};
