/**
 * Generic Layer Styling Utilities
 *
 * Zoom-based interpolation expressions and layer creation patterns for MapLibre.
 * Use these utilities to create consistent, scalable point and glow layers.
 */
import type { CircleStyleOptions, CircleLayerConfig, GlowPointLayerConfig } from './types';
export declare function getPointRadiusInterpolation(options?: CircleStyleOptions): unknown[];
/**
 * Get zoom-based radius interpolation for glow/hit-area layers
 * Slightly larger than point radius for visual effect and click detection
 *
 * @param options - Style options (scale, exponent)
 * @returns MapLibre interpolation expression
 */
export declare function getGlowRadiusInterpolation(options?: CircleStyleOptions): unknown[];
/**
 * Hover glow radius: slightly larger than base glow, still derived from point size.
 */
export declare function getHoverGlowRadiusInterpolation(options?: CircleStyleOptions): unknown[];
/** Selection ring stroke width (px); keep in sync with setupSelectionRingLayer paint. */
export declare const SELECTION_RING_STROKE_WIDTH = 2;
/** Clear space between point edge and ring inner edge (px). */
export declare const SELECTION_RING_GAP_PX = 0.5;
/**
 * Get zoom-based radius for selection ring: point radius + outline stroke + gap + half ring stroke.
 * MapLibre draws circle-stroke outside circle-radius; the ring must clear the outline edge.
 *
 * @param options - Style options (scale, exponent)
 * @param pointStrokeWidth - Point outline width (px or expression); default 0
 * @returns MapLibre expression
 */
export declare function getShadowRadiusInterpolation(options?: CircleStyleOptions): unknown[];
/**
 * Get zoom-based stroke width interpolation
 * Thinner at low zoom so the border doesn’t dominate small circles
 *
 * @param baseWidth - Base stroke width at mid zoom
 * @returns MapLibre interpolation expression
 */
export declare function getStrokeWidthInterpolation(baseWidth: number): unknown[];
/**
 * Return a copy of the object with undefined and null omitted.
 * Root cause fix: MapTiler/MapLibre coalesceChanges does Object.keys/entries on
 * layer layout/paint; passing null/undefined throws "Cannot convert undefined or null to object".
 */
export declare function omitNil<T extends Record<string, unknown>>(o: T): Record<string, unknown>;
/**
 * Create a circle layer specification
 * Returns a layer config object suitable for map.addLayer()
 *
 * @param config - Circle layer configuration
 * @returns MapLibre layer specification
 */
export declare function createCircleLayerSpec(config: CircleLayerConfig): Record<string, unknown>;
/**
 * Create glow + point layer combo
 * Common pattern: semi-transparent glow layer below, solid point layer above
 *
 * The glow layer serves dual purposes:
 * 1. Visual: Subtle glow effect around points
 * 2. Functional: Larger hit area for click/hover detection
 *
 * @param config - Layer configuration
 * @returns Object with created layer IDs
 *
 * @example
 * ```ts
 * const { glowLayerId, pointLayerId } = createGlowPointLayers({
 *   map,
 *   sourceId: 'points',
 *   layerPrefix: 'site',
 *   color: resolveDefaultLayerColor(),
 * });
 * ```
 */
export declare function createGlowPointLayers(config: GlowPointLayerConfig): {
    glowLayerId: string;
    pointLayerId: string;
};
/** Ring radius derived from the point layer's circle-radius (static or data-driven). */
