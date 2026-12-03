import type { MapMountPolicyOptions } from '../shared/types';
export type GkMapMountState = {
    shouldMount: boolean;
    isVisible: boolean;
    isScrollIdle: boolean;
};
export type CreateGkMapMountOptions = MapMountPolicyOptions;
/** Svelte-friendly mount policy with store-compatible subscribe(). */
export declare function createGkMapMount(options?: CreateGkMapMountOptions): {
    subscribe: (subscriber: import("./subscribe").Subscriber<GkMapMountState>) => () => void;
    get: () => GkMapMountState;
    start(container: HTMLElement): void;
    stop(): void;
    forceMount(): void;
    requestRemount(): void;
    destroy(): void;
};
