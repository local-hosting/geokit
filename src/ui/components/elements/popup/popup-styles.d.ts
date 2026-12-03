/**
 * Popup CSS styles (Single Responsibility: inject and provide popup styles)
 */
export declare function getPopupStylesCss(): string;
/**
 * Inject styled popup CSS into document head (idempotent).
 * Returns true if styles were already injected or successfully injected.
 */
export declare function injectPopupStyles(): boolean;
