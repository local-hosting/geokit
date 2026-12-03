/**
 * Point layer creation: add source + glow, shadow, hover, main circle layers (Single Responsibility)
 */
export type PointMapLike = {
    addSource: (id: string, spec: {
        type: string;
        data: GeoJSON.FeatureCollection;
        promoteId?: string;
    }) => void;
    addLayer: (spec: Record<string, unknown> & {
        id: string;
        type: string;
        source: string;
        paint?: Record<string, unknown>;
    }, beforeId?: string) => void;
};
export interface PointLayersOptions {
    map: PointMapLike;
    mapElement: HTMLElement | null;
    sourceId: string;
    layerId: string;
    shadowLayerId: string | null;
    glowLayerId: string | null;
    hoverSourceId: string | null;
    hoverLayerId: string | null;
    size: number;
    color: string;
    opacity: number;
    pointBlur: number;
    strokeWidth: number;
    strokeColor: string;
    strokeOpacity: number;
    glow: boolean;
    glowColor: string;
    glowOpacity: number;
    glowBlur: number;
    shadow: boolean;
    shadowColor: string;
    shadowOpacity: number;
    shadowBlur: number;
}
/**
 * Add point source and all circle layers (glow, shadow, hover, main). Caller owns layer IDs and style values.
 */
export declare function createPointLayers(opts: PointLayersOptions, pointData: GeoJSON.FeatureCollection): void;
