/**
 * Map control CSS injection (Single Responsibility: hide attribution, auto-hide controls)
 */
/** True when MapLibre corner control layout rules are present (Vite-injected CSS has no href). */
export declare function isMaplibreLayoutCssLoaded(): boolean;
export declare function injectHideAttributionStyles(): void;
export declare function injectAutoHideStyles(): void;
