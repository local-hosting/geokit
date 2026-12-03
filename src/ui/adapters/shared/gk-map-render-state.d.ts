import type { GkMapElement } from './types';
export declare function getGkMapInstance(element: GkMapElement | null | undefined): unknown;
/** True when map style loaded or canvas is present (ready watchdog / stuck recovery). */
export declare function isGkMapRenderable(element: GkMapElement, map: unknown): {
    styleLoaded: boolean;
    hasCanvas: boolean;
    ready: boolean;
};
