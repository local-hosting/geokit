/** Rounded-rect marker rasters — analytic, so they need no canvas and stay crisp when scaled. */
/** Badge rect inset from the raster edge (room for the SDF spread). */
export declare const ROUNDED_RECT_SDF_INSET_RATIO = 0.08;
/**
 * Corner radius as a fraction of the badge rect width — keep ≤0.16 so resources
 * read as rounded rectangles, not near-circles.
 */
export declare const ROUNDED_RECT_CORNER_RATIO_OF_WIDTH = 0.14;
/** White SDF rounded rect (`sdf: true`) — linear distance falloff gives anti-aliased edges. */
export declare function roundedRectSdfRaster(size: number): Uint8ClampedArray;
/**
 * Black pre-blurred rounded rect (non-SDF), same geometry as the SDF badge rect.
 * Falloff mirrors MapLibre `circle-blur`: solid inside `(1 - blur)` of the half-width,
 * smoothstep to clear at the edge.
 */
export declare function roundedRectShadowRaster(size: number, blur: number): Uint8ClampedArray;
