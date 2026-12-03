import type { GkMapContainerHandlers } from '../shared/container-lifecycle';
/** Container-scoped gk-map ready / unload / unfreeze (map pool). */
export declare function createGkMapContainer(handlers: GkMapContainerHandlers): {
    start(container: HTMLElement | null): void;
    stop(): void;
    destroy(): void;
};
