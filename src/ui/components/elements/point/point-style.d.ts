/**
 * Point style expressions and paint updates (Single Responsibility: circle radius/opacity expressions)
 */
/**
 * Zoom-based circle radius expression for main point (exponential interpolation).
 */
export declare function getZoomRadiusExpression(size: number): unknown[];
/** Selection ring stroke (px); ring center sits outside the point fill by gap + half stroke. */
export declare const POINT_SELECTION_RING_STROKE_WIDTH = 2;
/**
 * Selection ring radius: clears the point outline stroke, then a small gap, then the ring stroke.
 * MapLibre draws circle-stroke outside circle-radius.
 */
export declare function getSelectionRingRadiusExpression(size: number, strokeWidth?: number): unknown[];
/**
 * Shadow layer radius expression (slightly larger than main point).
 */
export declare function getShadowRadiusExpression(size: number): unknown[];
/**
 * Glow layer radius expression (halo behind point).
 */
export declare function getGlowRadiusExpression(size: number): unknown[];
/**
 * Hover glow radius expression.
 */
export declare function getHoverGlowRadiusExpression(size: number): unknown[];
export interface PointPaintOptions {
    size: number;
    color: string;
    opacity: number;
    strokeWidth: number;
    strokeColor: string;
    strokeOpacity: number;
}
/**
 * Apply main point layer paint properties (circle-radius, color, opacity, stroke).
 * Used by PointElement.updatePointStyle. Fails silently; caller may fall back to addPoint().
 */
export declare function applyPointPaintProperties(map: {
    setPaintProperty?: (layerId: string, name: string, value: unknown) => void;
} | null, layerId: string | null, options: PointPaintOptions): void;
