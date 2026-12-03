export type MapboxGlRuntime = {
    Map: new (...args: unknown[]) => unknown;
    NavigationControl?: new (...args: unknown[]) => unknown;
    ScaleControl?: new (...args: unknown[]) => unknown;
    FullscreenControl?: new (...args: unknown[]) => unknown;
    GeolocateControl?: new (...args: unknown[]) => unknown;
    Marker?: new (...args: unknown[]) => unknown;
    Popup?: new (...args: unknown[]) => unknown;
    accessToken?: string;
};
/** Normalize Vite/Rollup/CJS interop shapes from `import('mapbox-gl')`. */
export declare function resolveMapboxGlRuntime(imported: unknown): MapboxGlRuntime;
