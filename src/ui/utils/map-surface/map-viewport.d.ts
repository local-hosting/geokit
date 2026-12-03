export interface MapViewportLike {
    on(type: string, listener: () => void): void;
    off(type: string, listener: () => void): void;
}
/**
 * Invoke a callback when the map viewport stops changing after drag, zoom, rotate, pitch, or resize.
 * Returns a cleanup function that removes all listeners.
 */
export declare function onMapViewportSettled(map: MapViewportLike, onSettled: () => void): () => void;
