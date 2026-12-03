import type { GkMapLifecycleHandlers } from './types';
/**
 * Subscribe to gk-map lifecycle events on a single map element.
 * Returns teardown — call on unmount or before rebinding a new element.
 */
export declare function bindGkMapLifecycle(element: HTMLElement | null, handlers: GkMapLifecycleHandlers): () => void;
