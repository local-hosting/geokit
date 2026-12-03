import { type Ref } from 'vue';
import type { MapMountPolicyOptions } from '../shared/types';
export type UseGkMapMountOptions = MapMountPolicyOptions & {
    /** App-wide scroll idle ref from a host scroll gate composable. */
    scrollIdleRef?: Ref<boolean>;
};
/** Defer gk-map mount until visible (and optionally scroll-idle). */
export declare function useGkMapMount(containerRef: Ref<HTMLElement | null>, options?: UseGkMapMountOptions): {
    shouldMount: Ref<boolean, boolean>;
    isVisible: Ref<boolean, boolean>;
    isScrollIdle: Ref<boolean, boolean>;
    forceMount: () => void;
    requestRemount: () => void;
};
