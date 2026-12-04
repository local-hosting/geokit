/**
 * Map freeze/unfreeze helpers (Single Responsibility: style ready, resize, WebGL release delay)
 */
export { WEBGL_CONTEXTS_PER_MAP, WEBGL_CONTEXT_BUDGET, getWebGLMapBudget, getLiveMapCount, registerLiveMap, unregisterLiveMap, reconcileLiveMapCountFromDom, canCreateAnotherMap, getMaxActiveMaps, } from './map-webgl-budget';
type MapLike = {
    isStyleLoaded?: () => boolean;
    getStyle?: () => unknown;
    off?: (event: string, fn: () => void) => void;
    on?: (event: string, fn: () => void) => void;
    resize?: () => void;
    triggerRepaint?: () => void;
    loaded?: () => boolean;
    once?: (event: string, fn: () => void) => void;
};
/**
 * Wait for map style readiness through provider events or a bounded timeout.
 */
export declare function waitForMapStyleReady(map: MapLike | null, timeout?: number): Promise<boolean>;
export declare function whenStyleReady(map: MapLike | null, timeout?: number): Promise<void>;
/**
 * Wait for map to be fully ready (idle state).
 */
export declare function waitForReady(map: MapLike | null, timeout?: number): Promise<void>;
/**
 * Resize map to container and trigger repaint.
 * Skips resize when the host/container is hidden or zero-size to avoid MapTiler transformMat4 crashes.
 */
export declare function resizeAndRepaintMap(map: MapLike | null, hostElement?: HTMLElement | null): void;
/**
 * Wait until a new map can be created without exceeding the WebGL budget.
 * Returns false when the budget stays full past timeoutMs.
 */
export declare function waitUntilCanCreateMap(timeoutMs?: number): Promise<boolean>;
/**
 * Wait for WebGL context to be released (double rAF + delay). Call after map.remove().
 */
export declare function delayForWebGLRelease(delayMs?: number): Promise<void>;
