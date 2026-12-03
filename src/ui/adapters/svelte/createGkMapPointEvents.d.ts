import type { GkPointEventHandlers } from '../../utils/map-events';
/** Lifecycle-aware gk-point-* binding; teardown from onDestroy. */
export declare function createGkMapPointEvents(getContainer: () => HTMLElement | null, handlers: GkPointEventHandlers): () => void;
