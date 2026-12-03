import type { GkH3PaintAttributes } from './sync-gk-map-child-attributes';
/** Scope ring line width (committed / tentative / live outer). */
export declare const GK_H3_SCOPE_OUTER_STROKE_WIDTH = 2;
export declare const GK_H3_SCOPE_LIVE_OUTER_STROKE_WIDTH = 2.5;
export declare const GK_H3_SCOPE_INNER_STROKE_WIDTH = 0;
/** Semi-transparent outline for outer pan-lock / scope hex rings. */
export declare function gkH3ScopeOuterStrokeColor(strokeHex: string): string;
/** Softer outline for inner scope hex (nested inside the outer ring). */
export declare function gkH3ScopeInnerStrokeColor(strokeHex: string): string;
export declare function resolveGkH3StrokeColor(theme: string, accentHex?: string | null): string;
/** Inner geo-scope hex (`gk-h3` on the locker cell). */
export declare function coreGkH3PaintForTheme(theme: string, _accentHex?: string | null): GkH3PaintAttributes;
/** Outer pan-lock region — see `mapCameraScopeH3Cells` / `panLockH3CellFromMapCamera`. */
export declare function outerRegionGkH3PaintForTheme(theme: string, _accentHex?: string | null): GkH3PaintAttributes;
/** Save-hover preview — inner hex. */
export declare function tentativeInnerGkH3PaintForTheme(theme: string): GkH3PaintAttributes;
/** Save-hover preview — outer pan-lock hex. */
export declare function tentativeOuterGkH3PaintForTheme(theme: string): GkH3PaintAttributes;
/** Live pan scope — outer hex matching locker-bar inspect title (`MAP_VIEW_SCOPE_LIVE`). */
export declare function liveScopeOuterGkH3PaintForTheme(theme: string, accentHex?: string | null): GkH3PaintAttributes;
/** Live pan scope — inner hex (fill only; outer carries the outline). */
export declare function liveScopeInnerGkH3PaintForTheme(theme: string, accentHex?: string | null): GkH3PaintAttributes;
