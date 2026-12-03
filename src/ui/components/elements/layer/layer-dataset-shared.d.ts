import type { CellLayerId } from '@local-hosting/waystone/core/types/cell-layers.types';
import { mapViewportBounds } from '@local-hosting/waystone/h3';
import type { LayerDatasetContext, LayerDatasetHandle, LayerDatasetOptions } from './layer-datasets';
export type LayerDatasetMap = NonNullable<LayerDatasetContext['map']>;
export type OutlineLayerConfig = {
    polygonSourceId: string;
    lineSourceId: string;
    fillLayerId: string;
    lineLayerId: string;
    lineColor?: string | unknown[];
    lineWidth?: number | unknown[];
    minzoom?: number;
    lineMinzoom?: number;
    fillColor?: string | unknown[];
    fillOpacity?: number;
};
export declare function isDatasetAnchorLayer(layerId: string): boolean;
export declare function findDatasetAnchorBeforeId(map: LayerDatasetMap): string | undefined;
export declare function resolveDatasetBeforeLayerId(map: LayerDatasetMap, options: LayerDatasetOptions): string | undefined;
export declare function mapDatasetZoom(map: LayerDatasetMap): number;
export declare function waitForDatasetMapViewport(map: LayerDatasetMap, timeoutMs?: number): Promise<ReturnType<typeof mapViewportBounds>>;
export declare function dispatchLayerShardEvent(element: HTMLElement, detail: {
    cellId?: string;
    featureCount: number;
    layer: string;
}): void;
export declare function buildOutlineLayerConfig(ids: Pick<OutlineLayerConfig, 'polygonSourceId' | 'lineSourceId' | 'fillLayerId' | 'lineLayerId'>, options: LayerDatasetOptions, defaults: {
    lineColor: string;
    lineWidth: number | unknown[];
    minzoom?: number;
    lineMinzoom?: number;
}): OutlineLayerConfig;
export type OutlineLayerOps = {
    add: (map: LayerDatasetMap, features: GeoJSON.FeatureCollection, config: OutlineLayerConfig, beforeLayerId?: string) => void;
    applyPaint: (map: LayerDatasetMap, config: OutlineLayerConfig) => void;
    remove: (map: LayerDatasetMap, ids: Pick<OutlineLayerConfig, 'polygonSourceId' | 'lineSourceId' | 'fillLayerId' | 'lineLayerId'>) => void;
    refresh?: (map: LayerDatasetMap, features: GeoJSON.FeatureCollection, config: Pick<OutlineLayerConfig, 'polygonSourceId' | 'lineSourceId'>) => void;
};
export declare function bindOutlineViewportRefresh(map: LayerDatasetMap, loadFeatures: () => Promise<GeoJSON.FeatureCollection | null>, config: Pick<OutlineLayerConfig, 'polygonSourceId' | 'lineSourceId'>, ops: Pick<OutlineLayerOps, 'refresh'>, debounceMs?: number): () => void;
export declare function attachOutlineLayers(map: LayerDatasetMap, features: GeoJSON.FeatureCollection, config: OutlineLayerConfig, ops: OutlineLayerOps, beforeLayerId?: string): void;
export declare function createOutlineLayerHandle(map: LayerDatasetMap, config: OutlineLayerConfig, remove: OutlineLayerOps['remove'], options?: {
    hitLayerIds?: string[];
    cleanupExtra?: () => void;
}): LayerDatasetHandle;
export declare function mountLoadedOutlineDataset(ctx: LayerDatasetContext, config: OutlineLayerConfig, loadFeatures: (ctx: LayerDatasetContext) => Promise<GeoJSON.FeatureCollection | null>, ops: OutlineLayerOps, handleOptions?: {
    hitLayerIds?: string[] | ((ctx: LayerDatasetContext) => string[] | undefined);
    cleanupExtra?: () => void;
    afterMount?: (ctx: LayerDatasetContext, config: OutlineLayerConfig) => (() => void) | void;
}): Promise<LayerDatasetHandle | null>;
export type CellLayerLoaderForViewport = {
    loadLayerForViewport: (options: {
        viewport: {
            bounds: NonNullable<ReturnType<typeof mapViewportBounds>>['bounds'];
            centerLat: number;
            centerLng: number;
            zoom: number;
        };
        layer: CellLayerId;
        target: Map<string, GeoJSON.Feature>;
        getFeatureId: (feature: GeoJSON.Feature) => string | null;
        onShardMerged?: (detail: {
            cellId: string;
            featureCount: number;
        }) => void;
        replace?: boolean;
        loadedCellIds?: Set<string>;
    }) => Promise<{
        requestedCells: number;
        loadedCells: number;
        features: number;
    }>;
};
export declare function loadCellLayerForViewport(options: {
    map: LayerDatasetMap;
    cellLoader: CellLayerLoaderForViewport;
    layer: CellLayerId;
    target: Map<string, GeoJSON.Feature>;
    loadedCellIds: Set<string>;
    getFeatureId: (feature: GeoJSON.Feature) => string | null;
    onShardMerged?: (detail: {
        cellId: string;
        featureCount: number;
    }) => void;
    replace?: boolean;
}): Promise<{
    requestedCells: number;
    loadedCells: number;
    features: number;
} | null>;
