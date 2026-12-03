import type { GkPointEventHandlers } from '../../utils/map-events';
/** Lifecycle-aware gk-point-* binding for maps inside a container (pool-safe). */
export declare function useGkMapPointEvents(container: HTMLElement | null, handlers: GkPointEventHandlers): void;
