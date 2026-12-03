/**
 * Generic Layer Styling Utilities
 *
 * Zoom-based interpolation expressions and layer creation patterns for MapLibre.
 * Use these utilities to create consistent, scalable point and glow layers.
 */
import type { CategoryStyleConfig, FeatureStateOpacityConfig, CircleStyleOptions } from './types';
export declare function safeGet(property: string, fallback: string): unknown[];
export declare function safeGet(property: string, fallback: number): unknown[];
/**
 * Build a category-based color expression.
 * Creates a 'case' expression that matches property values to colors.
 * Uses coalesce so unknown/missing property values use the default (avoids MapLibre "unknown feature value").
 *
 * @param config - Category style configuration
 * @returns MapLibre expression for circle-color
 *
 * @example
 * ```ts
 * const colorExpr = buildCategoryColorExpression({
 *   property: 'brand',
 *   categories: {
 *     'premium': { color: '#gold' },
 *     'standard': { color: '#silver' },
 *   },
 *   defaults: { color: '#gray' }
 * });
 * ```
 */
export declare function buildCategoryColorExpression(config: CategoryStyleConfig): unknown[];
/**
 * Build a category-based glow opacity expression with hover/selected states.
 * Creates an expression that handles feature-state for interactions.
 *
 * @param config - Category style configuration
 * @param stateConfig - Feature state opacity overrides
 * @returns MapLibre expression for circle-opacity
 */
export declare function buildCategoryGlowOpacityExpression(config: CategoryStyleConfig, stateConfig?: FeatureStateOpacityConfig): unknown[];
/**
 * Build a category-based stroke width expression.
 *
 * @param config - Category style configuration
 * @returns MapLibre expression for circle-stroke-width
 */
export declare function buildCategoryStrokeWidthExpression(config: CategoryStyleConfig): unknown[];
/**
 * Build a category-based radius scale expression.
 * Use with pointRadius: ['*', baseRadius, scaleExpression]
 *
 * @param config - Category style configuration
 * @returns MapLibre expression for radius multiplier
 */
export declare function buildCategoryRadiusScaleExpression(config: CategoryStyleConfig): unknown[];
/**
 * Build an opacity expression based on whether a property exists (e.g., rating).
 * Useful for showing rated items more prominently than unrated ones.
 *
 * @param ratingProperty - Property name to check (e.g., 'averageRating')
 * @param ratedOpacity - Opacity when property exists (default: 1)
 * @param unratedOpacity - Opacity when property doesn't exist (default: 0.55)
 * @param includeHoverStates - Whether to include hover/selected states
 * @returns MapLibre expression for circle-opacity
 */
export declare function buildRatingOpacityExpression(ratingProperty?: string, ratedOpacity?: number, unratedOpacity?: number, includeHoverStates?: boolean): unknown[];
/**
 * Build a simple feature-state opacity expression.
 * Adds hover and selected states to a base opacity.
 *
 * @param baseOpacity - Default opacity value
 * @param hoverOpacity - Opacity on hover (default: 1)
 * @param selectedOpacity - Opacity when selected (default: 1)
 * @returns MapLibre expression for circle-opacity
 */
export declare function buildFeatureStateOpacityExpression(baseOpacity: number, hoverOpacity?: number, selectedOpacity?: number): unknown[];
/** Minimum circle radius in pixels (MapTiler/MapLibre can drop sub-2px points). */
export declare const MIN_POINT_RADIUS_PX = 3;
/** Padding beyond point edge for base glow halo (px). */
export declare const GLOW_HIT_PADDING_PX = 2;
/** Padding beyond point edge for hover halo (px). */
export declare const HOVER_GLOW_PADDING_PX = 3.5;
/** Bake a px offset into interpolate stops (MapTiler-safe; avoids ['+', interpolate, n]). */
export declare function offsetRadiusInterpolation(interpolate: unknown[], offset: number, minRadius?: number): unknown[];
export declare function scaleRadiusInterpolation(interpolate: unknown[], scale: number, minRadiusPx?: number): unknown[];
export declare function defaultScaleFromMatchExpression(scaleExpression: unknown[]): number;
/**
 * Multiply a base radius expression by a scale expression.
 * Useful for category-based radius scaling.
 *
 * MapTiler/MapLibre silently reject `['*', interpolate, match]` and `case` branches that
 * return interpolate expressions for circle-radius. When the scale is a match expression,
 * we apply the match fallback scale to the interpolate stops instead.
 *
 * @param baseRadius - Base radius expression (e.g., from getPointRadiusInterpolation)
 * @param scaleExpression - Scale multiplier expression (e.g., from buildCategoryRadiusScaleExpression)
 * @returns MapLibre expression for scaled radius
 */
export declare function multiplyRadiusExpression(baseRadius: unknown[], scaleExpression: unknown[] | number, options?: Pick<CircleStyleOptions, 'minRadiusPx'>): unknown[];
/**
 * Get zoom-based radius interpolation for point circles
 * Creates smooth scaling from min to max zoom levels
 *
 * @param options - Style options (scale, exponent)
 * @returns MapLibre interpolation expression
 *
 * @example
 * ```ts
 * const radius = getPointRadiusInterpolation({ scale: 1.5 });
 * map.addLayer({
 *   paint: { 'circle-radius': radius }
 * });
 * ```
 */
