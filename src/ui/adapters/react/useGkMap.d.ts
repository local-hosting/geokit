import type { GkMapElement, GkMapLifecycleHandlers } from '../shared/types';
export type UseGkMapOptions = GkMapLifecycleHandlers;
export type UseGkMapReturn = {
    mapElement: GkMapElement | null;
    mapInstance: unknown;
    isReady: boolean;
    setMapElement: (element: GkMapElement | null) => void;
};
/** Track a gk-map element via callback ref. */
export declare function useGkMap(options?: UseGkMapOptions): UseGkMapReturn;
