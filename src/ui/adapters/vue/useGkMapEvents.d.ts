import { type Ref } from 'vue';
import { type GkPointEventHandlers } from '../../utils/map-events';
import type { GkMapElement } from '../shared/types';
export type UseGkMapEventsOptions = {
    mapInstance?: Ref<unknown>;
};
/** Bind gk-point-* events on a gk-map element with automatic cleanup. */
export declare function useGkMapEvents(mapElement: Ref<GkMapElement | null>, handlers: GkPointEventHandlers, options?: UseGkMapEventsOptions): void;
