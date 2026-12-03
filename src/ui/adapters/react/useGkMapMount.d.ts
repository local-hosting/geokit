import type { MapMountPolicyOptions } from '../shared/types';
export type UseGkMapMountOptions = MapMountPolicyOptions & {
    /** App-wide scroll idle from useGkScrollIdle(). */
    isScrollIdle?: boolean;
};
/** Defer gk-map mount until visible (and optionally scroll-idle). */
export declare function useGkMapMount(container: HTMLElement | null, options?: UseGkMapMountOptions): {
    shouldMount: boolean;
    isVisible: boolean;
    isScrollIdle: boolean;
    forceMount: () => void | undefined;
    requestRemount: () => void;
};
