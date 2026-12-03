/**
 * Semantic gk-map events from MapLibre (moveend, background click).
 */
type MapLike = {
    on?: (event: string, layerOrHandler?: unknown, handler?: unknown) => void;
    off?: (event: string, layerOrHandler?: unknown, handler?: unknown) => void;
    getBounds?: () => unknown;
};
export type GkMapMoveEndDetail = {
    map: unknown;
    element: HTMLElement;
    bounds?: unknown;
};
export type GkMapClickDetail = {
    lngLat?: {
        lng: number;
        lat: number;
    };
    map: unknown;
    element: HTMLElement;
    originalEvent?: Event;
};
/** Dispatch gk-map-moveend and gk-map-click from a MapLibre map instance. */
export declare function bindGkMapSemanticEvents(mapElement: HTMLElement, map: MapLike): () => void;
export {};
