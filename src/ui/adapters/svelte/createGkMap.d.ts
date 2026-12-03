import type { GkMapElement, GkMapLifecycleHandlers } from '../shared/types';
export type CreateGkMapOptions = GkMapLifecycleHandlers;
export type GkMapState = {
    mapElement: GkMapElement | null;
    mapInstance: unknown;
    isReady: boolean;
};
/** Svelte-friendly gk-map state with store-compatible subscribe(). */
export declare function createGkMap(options?: CreateGkMapOptions): {
    subscribe: (subscriber: import("./subscribe").Subscriber<GkMapState>) => () => void;
    get: () => GkMapState;
    setMapElement: (element: GkMapElement | null) => void;
    destroy: () => void;
};
