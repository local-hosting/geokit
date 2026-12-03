/** Badge image width as a share of the key-colored core disk diameter. */
export declare const SHARED_POINT_BADGE_ICON_DISK_FILL = 1.2;
/** Glyph diameter per zoom stop of a core-radius interpolate expression. */
export declare function sharedPointBadgeIconSizeForRadiusExpression(radius: unknown[]): unknown[];
/** Zoom-scaled `icon-size` that keeps a raster-size badge image centered on the core disk. */
export declare function sharedPointBadgeIconSizeExpression(): unknown[];
/**
 * Glyph icon scale — matches the place badge **core** (not the full stacked diameter).
 * Scaling the glyph to the outer disc makes the white faces cover the key fill.
 */
export declare function sharedPointBadgeIconSizeForGlyphDiskExpression(): unknown[];
