export type GkScrollIdleState = {
    isScrollIdle: boolean;
};
/** Shared scroll-idle store for deferring map mounts during scroll. */
export declare function createGkScrollIdle(idleMs?: number): {
    subscribe: (subscriber: import("./subscribe").Subscriber<GkScrollIdleState>) => () => void;
    get: () => GkScrollIdleState;
    start(): void;
    stop(): void;
    destroy(): void;
};
