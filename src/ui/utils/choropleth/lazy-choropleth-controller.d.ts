/**
 * Lazy choropleth fill layer — load on first show, visibility toggle, teardown.
 */
import type { FeatureCollection } from 'geojson';
import { type ChoroplethFillLayerMap, type ChoroplethFillLayerSpec } from './choropleth-fill-layer';
export type LazyChoroplethControllerOptions = {
    spec: ChoroplethFillLayerSpec;
    loadGeoJson: () => Promise<FeatureCollection | null>;
    resolveInsertBefore?: (map: ChoroplethFillLayerMap) => string | undefined;
    hiddenOpacity?: unknown;
};
export declare function createLazyChoroplethController(options: LazyChoroplethControllerOptions): {
    isLayerCreated: () => boolean;
    ensureLoaded: (map: ChoroplethFillLayerMap, visible: boolean) => Promise<void>;
    onVisibilityChange: (map: ChoroplethFillLayerMap | null | undefined, visible: boolean) => Promise<void>;
    setVisibility: (map: ChoroplethFillLayerMap | null | undefined, visible: boolean) => void;
    cleanup: (map?: ChoroplethFillLayerMap | null) => void;
};
