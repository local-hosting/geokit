import type { GkMapElement } from './types';
export type MapReadyWatchdogOptions = {
    maxMs?: number;
    canvasReadyMs?: number;
    pollMs?: number;
    isCancelled?: () => boolean;
    isAlreadyHandled?: () => boolean;
    onReady: (detail: {
        element: GkMapElement;
        map: unknown;
    }) => void | Promise<void>;
    onTimeout?: (detail: {
        element: GkMapElement;
        map: unknown | null;
    }) => void;
    onForceReady?: (detail: {
        element: GkMapElement;
        map: unknown;
        styleLoaded: boolean;
        hasCanvas: boolean;
        elapsedMs: number;
    }) => void;
};
/** Poll until style/canvas ready when gk-map-ready never fires. */
export declare function scheduleMapReadyWatchdog(element: GkMapElement, options: MapReadyWatchdogOptions): () => void;
/** Force ready when gk-map-stuck fires but canvas/style are already loaded. */
export declare function tryForceGkMapReady(element: GkMapElement, onReady: (detail: {
    element: GkMapElement;
    map: unknown;
}) => void | Promise<void>): boolean;
