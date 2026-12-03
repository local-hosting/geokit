/**
 * Provider CSS detection for Vite (injected `<style>` tags have no `href`).
 * Mapbox detects its own CSS via `.mapboxgl-canary { background-color: salmon }`.
 */
/** Same probe Mapbox GL runs in `Map` — computed salmon on `.mapboxgl-canary`. */
export declare function isMapboxGlCssApplied(): boolean;
/** True when Mapbox GL layout CSS is present (stylesheet rule or live canary). */
export declare function isMapboxGlCssLoaded(): boolean;
/** Poll until Mapbox's canary probe passes (Vite may resolve CSS before styles apply). */
export declare function waitForMapboxGlCssApplied(timeoutMs?: number): Promise<void>;
/** Import mapbox-gl.css and wait until Mapbox would accept layout CSS as loaded. */
export declare function ensureMapboxGlCss(): Promise<void>;
export declare function ensureMaplibreGlCss(): Promise<void>;
