import { type Ref } from 'vue';
import type { GkMapContainerHandlers } from '../shared/container-lifecycle';
/** Container-scoped gk-map ready / unload / unfreeze (map pool). */
export declare function useGkMapContainer(containerRef: Ref<HTMLElement | null>, handlers: GkMapContainerHandlers): void;
