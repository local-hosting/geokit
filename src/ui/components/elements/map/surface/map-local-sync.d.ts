import type { MapCameraFrame, MapLocalPersistScope } from '@local-hosting/waystone/core/contract/offline';
type MapMoveendLike = {
    on?: (event: string, handler: () => void) => void;
    off?: (event: string, handler: () => void) => void;
    getCenter?: () => {
        lat: number;
        lng: number;
    };
    getZoom?: () => number;
    getPitch?: () => number;
    getBearing?: () => number;
    jumpTo?: (opts: {
        center: [number, number];
        zoom: number;
        pitch?: number;
        bearing?: number;
    }) => void;
};
export type MapLocalSyncHandle = {
    unbind: () => void;
};
export declare function readCameraFrameFromMap(map: MapMoveendLike | null | undefined): MapCameraFrame | null;
export declare function normalizeStoredCameraFrame(frame: unknown): MapCameraFrame | null;
export declare function applyCameraFrameToMap(map: MapMoveendLike | null | undefined, frame: MapCameraFrame): void;
export declare function loadLocalCameraFrame(mapId: string, scope?: MapLocalPersistScope): Promise<MapCameraFrame | null>;
export declare function restoreLocalCameraToMap(map: MapMoveendLike | null | undefined, mapId: string, scope?: MapLocalPersistScope): Promise<boolean>;
/**
 * Debounced moveend → `MapLocalStore` camera frame (session/durable), keyed by `mapId`.
 */
export declare function bindMapMoveendLocalSync(map: MapMoveendLike | null | undefined, options: {
    mapId: string;
    persistScope?: MapLocalPersistScope;
    debounceMs?: number;
}): MapLocalSyncHandle;
export {};
