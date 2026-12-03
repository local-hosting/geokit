import type { Alias, Plugin } from 'vite';
/**
 * Resolve map SDK paths nested under geokit without adding maplibre / mapbox / maptiler as app deps.
 * MapTiler SDK expects a default export; the production UMD build does not provide one under native ESM.
 */
export declare function geokitConsumerViteResolveAliases(geokitPackageRoot: string): Alias[];
/** esbuild alias map for optimizeDeps (same paths as {@link geokitConsumerViteResolveAliases}). */
export declare function geokitConsumerOptimizeDepsEsbuildAliases(geokitPackageRoot: string): Record<string, string>;
/** Pre-resolve nested map SDK ids (Vite alias alone can miss optimizeDeps edge cases). */
export declare function geokitConsumerViteResolvePlugin(geokitPackageRoot: string): Plugin;
