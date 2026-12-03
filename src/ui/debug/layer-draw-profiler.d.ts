/**
 * MapLibre layer draw profiler — wraps painter.renderLayer to time each layer pass.
 */
export type LayerDrawDetail = {
    layerId: string;
    layerType: string;
    sourceType: string | null;
    tiles: number;
    features: number | null;
    ms: number;
    zoom: number;
};
export type LayerDrawIdleSnapshot = {
    layerDraws: number;
    maxDrawsPerFrame: number;
    frames: number;
    slowFrames: number;
    maxFrameMs: number;
    topLayers: Array<{
        layer: string;
        totalMs: number;
        draws: number;
    }>;
    sourceLoads: number;
    customSourceLoads: number;
    customLayerCount: number | null;
};
export type LayerDrawProfilerOptions = {
    enabled?: boolean;
    verbose?: boolean;
    onDraw?: (detail: LayerDrawDetail & {
        source: string | null;
        hidden: boolean;
        hint: string | null;
    }) => void;
    onSlowFrame?: (detail: {
        frameMs: number;
        topLayers: Array<{
            layer: string;
            ms: number;
        }>;
    }) => void;
    onIdleSummary?: (snapshot: LayerDrawIdleSnapshot) => void;
    onVerboseIdleLayers?: (layers: unknown[]) => void;
    onVerboseIdleSources?: (sources: unknown[]) => void;
    onAttach?: (detail: {
        zoom: number | null;
    }) => void;
    onDetach?: () => void;
    onSkipped?: (reason: string) => void;
    slowHint?: (detail: LayerDrawDetail) => string | null;
    globalKeyPrefix?: string;
};
export type MapLayerDrawProfilerCleanup = () => void;
/**
 * Attach per-layer draw timing to a Mapbox map instance.
 * Safe to call once per map; no-op when profiler is disabled.
 */
export declare function attachLayerDrawProfiler(map: unknown, options?: LayerDrawProfilerOptions): MapLayerDrawProfilerCleanup;
