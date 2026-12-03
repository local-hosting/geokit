import type { Bounds } from '@local-hosting/waystone/core/types';
export declare const GK_FLY_TO_BOUNDS_EVENT = "gk-fly-to-bounds";
export type GkFlyToBoundsDetail = {
    /** Target map/card id (e.g. market slug). Omit to broadcast. */
    sourceId?: string;
    bounds: Bounds;
    market?: string;
};
export declare function dispatchGkFlyToBounds(detail: GkFlyToBoundsDetail): void;
/** Listen for fly-to requests scoped to a map container source id. */
export declare function bindGkFlyToBounds(sourceId: string | undefined, onFly: (detail: GkFlyToBoundsDetail) => void): () => void;
