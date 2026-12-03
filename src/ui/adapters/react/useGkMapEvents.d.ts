import { type GkPointEventHandlers } from '../../utils/map-events';
import type { GkMapElement } from '../shared/types';
export type UseGkMapEventsOptions = {
    mapInstance?: unknown;
};
/** Bind gk-point-* events on a gk-map element with automatic cleanup. */
export declare function useGkMapEvents(mapElement: GkMapElement | null, handlers: GkPointEventHandlers, options?: UseGkMapEventsOptions): void;
