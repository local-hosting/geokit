import { type Ref } from 'vue';
import type { GkPointEventHandlers } from '../../utils/map-events';
/** Lifecycle-aware gk-point-* binding for maps inside a container (pool-safe). */
export declare function useGkMapPointEvents(containerRef: Ref<HTMLElement | null>, handlers: GkPointEventHandlers): void;
