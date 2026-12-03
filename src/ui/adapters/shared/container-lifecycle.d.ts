import type { GkMapLifecycleDetail } from './types';
export type GkMapContainerHandlers = {
    onReady?: (detail: GkMapLifecycleDetail) => void | Promise<void>;
    onUnload?: (detail: GkMapLifecycleDetail) => void;
    onUnfreeze?: (detail: GkMapLifecycleDetail) => void | Promise<void>;
};
/** Subscribe to gk-map lifecycle for maps inside a container (map pool). */
export declare function bindGkMapContainerLifecycle(container: HTMLElement | null, handlers: GkMapContainerHandlers): () => void;
