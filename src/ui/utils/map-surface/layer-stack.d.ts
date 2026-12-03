/**
 * MapLibre layer z-order helpers (style-order introspection and stacking).
 */
export type StyleLayerLike = {
    id?: string;
    type?: string;
};
export type MapWithStyle = {
    getStyle?: () => {
        layers?: StyleLayerLike[];
    };
    getLayer?: (id: string) => unknown;
    moveLayer?: (layerId: string, beforeId?: string) => void;
};
export type FindInsertBeforeLayerOptions = {
    skipLayer?: (layer: StyleLayerLike) => boolean;
    matchLayer: (layer: StyleLayerLike) => boolean;
};
export declare function findInsertBeforeLayer(map: MapWithStyle | null | undefined, options: FindInsertBeforeLayerOptions): string | undefined;
export declare function listLayerIdsByPrefix(map: MapWithStyle | null | undefined, prefix: string): string[];
export declare function datasetFillLayerId(dataset: string): string;
export declare function isGkDatasetOutlineLayerId(id: string, choroplethDataset?: string): boolean;
/** Stack gk-dataset outline line layers above a choropleth fill layer. */
export declare function stackGkOutlineLayersAboveDatasetFill(map: MapWithStyle | null | undefined, fillLayerId: string): void;
export declare function stackLayersAboveAnchor(map: MapWithStyle | null | undefined, layerIds: readonly string[], anchorLayerId: string): void;
