/**
 * Scroll-idle observer (framework-agnostic).
 *
 * Fires when the user has not scrolled for a given delay. Use to defer work
 * (e.g. activating map cards) until scroll stops, so UIs feel responsive.
 *
 * @example
 * // Vanilla
 * const scrollIdle = createScrollIdle({ idleMs: 350, onStateChange: (isIdle) => { ... } });
 * scrollIdle.start();
 * // on unmount: scrollIdle.stop();
 *
 * @example
 * // Vue: useScrollIdle can wrap this and expose a ref
 */
export interface ScrollIdleOptions {
    /** Milliseconds without scroll/wheel/touchmove before considered idle. */
    idleMs: number;
    /** Called when idle state changes (true = idle, false = scrolling). */
    onStateChange?: (isIdle: boolean) => void;
}
export interface ScrollIdleApi {
    start(): void;
    stop(): void;
    /** Current idle state (true after idleMs of no scroll). */
    getIsIdle(): boolean;
}
/**
 * Create a scroll-idle observer. Call start() when the scroll context is active
 * (e.g. grid is visible) and stop() when unmounting so listeners are removed.
 */
export declare function createScrollIdle(options: ScrollIdleOptions): ScrollIdleApi;
