import { type Ref } from 'vue';
import type { GkMapElement, GkMapLifecycleHandlers } from '../shared/types';
export type UseGkMapOptions = GkMapLifecycleHandlers;
export type UseGkMapReturn = {
    mapElement: Ref<GkMapElement | null>;
    mapInstance: Ref<unknown>;
    isReady: Ref<boolean>;
    setMapElement: (element: GkMapElement | null) => void;
};
/** Track a declarative gk-map ref: ready state, map instance, lifecycle callbacks. */
export declare function useGkMap(elementRef?: Ref<GkMapElement | null | undefined>, options?: UseGkMapOptions): UseGkMapReturn;
