/**
 * Choropleth fill + optional outline with feature-state highlight.
 */
import type { FeatureCollection } from 'geojson';
export type ChoroplethFeatureStateMap = {
    getStyle?(): unknown;
    getSource?(id: string): {
        setData?: (data: FeatureCollection) => void;
    } | undefined;
    getLayer?(id: string): unknown;
    addSource?(id: string, spec: Record<string, unknown>): void;
    addLayer?(layer: Record<string, unknown>, before?: string): void;
    removeLayer?(id: string): void;
    removeSource?(id: string): void;
    setPaintProperty?(layer: string, prop: string, value: unknown): void;
    setFeatureState?(target: {
        source: string;
        id: string;
    }, state: Record<string, unknown>): void;
    removeFeatureState?(target: {
        source: string;
        id?: string;
    }): void;
};
export type ChoroplethFeatureStateSpec = {
    sourceId: string;
    fillLayerId: string;
    outlineLayerId?: string;
    promoteId?: string;
    sourceOptions?: Record<string, unknown>;
    fillPaint: Record<string, unknown>;
    outlinePaint?: Record<string, unknown>;
    resolveInsertBefore?: (map: ChoroplethFeatureStateMap) => string | undefined;
    stackLayers?: (map: ChoroplethFeatureStateMap) => void;
};
export declare function createChoroplethFeatureStateController(spec: ChoroplethFeatureStateSpec): {
    spec: ChoroplethFeatureStateSpec;
    isMounted: () => boolean;
    mount: (map: ChoroplethFeatureStateMap) => void;
    teardown: (map: ChoroplethFeatureStateMap | null | undefined) => void;
    ensureMounted: (map: ChoroplethFeatureStateMap) => void;
    setData: (map: ChoroplethFeatureStateMap, data: FeatureCollection) => void;
    setFillOpacity: (map: ChoroplethFeatureStateMap, opacity: unknown) => void;
    highlightFeature: (map: ChoroplethFeatureStateMap, featureId: string | null, reload?: () => Promise<void>) => void;
    getHighlightedId: () => string | null;
};
