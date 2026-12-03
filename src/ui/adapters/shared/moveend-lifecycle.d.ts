import type { GkMapMoveEndDetail } from '../../utils/map-semantic-events';
/** Attach gk-map-moveend listener when map inside container is ready/unfrozen. */
export declare function bindGkMapMoveendLifecycle(container: HTMLElement | null, handler: (detail: GkMapMoveEndDetail) => void): () => void;
/** Document-level fly-to listener scoped by sourceId. */
export { bindGkFlyToBounds, dispatchGkFlyToBounds, GK_FLY_TO_BOUNDS_EVENT } from './fly-to-bounds-events';
export type { GkFlyToBoundsDetail } from './fly-to-bounds-events';
