/**
 * Compact embed scaling for shared point layers — shrink radii when the map
 * container is shorter than a reference height (e.g. sidebar strip vs full card).
 */
import type { MapInstance } from '../../providers/types';
import type { ApplySharedPointPaintOptions } from '../paint/shared-point-paint';
export declare const DEFAULT_EMBED_REFERENCE_HEIGHT_PX = 400;
/** Reference height for short sidebar strips (~180px) so embed scale shrinks further. */
export declare const COMPACT_SIDEBAR_REFERENCE_HEIGHT_PX = 528;
export declare const DEFAULT_EMBED_MIN_SCALE = 0.35;
/** Lower floor for compact embed maps so dense continental views can shrink below 3px. */
/** Safari and dense sidebar maps need ≥2px or circles vanish. */
export declare const COMPACT_EMBED_MIN_RADIUS_PX = 2;
/** No blur on compact embed glow — circle-blur softens tiny points into fuzzy halos. */
export declare const COMPACT_EMBED_GLOW_BLUR = 0;
/** Above this zoom, embed shrink is not applied — points grow with zoom when inspecting points. */
export declare const COMPACT_EMBED_ZOOM_GROWTH_THRESHOLD = 8;
export interface EmbedPointScaleFromHeightOptions {
    referenceHeightPx?: number;
    minScale?: number;
    maxScale?: number;
}
/** Scale multiplier from container height (1 = reference height or taller). */
export declare function embedPointScaleFromHeight(heightPx: number, options?: EmbedPointScaleFromHeightOptions): number;
export interface ResolveEmbedPointScaleOptions extends EmbedPointScaleFromHeightOptions {
    map?: MapInstance | null;
    container?: HTMLElement | null;
    /** Explicit multiplier; skips height detection when set. Capped at maxScale. */
    embedPointScale?: number;
    /** Derive scale from map/container height when true. */
    compactPoints?: boolean;
}
/** Resolve embed scale for shared point layers (1 = no shrink). */
export declare function resolveEmbedPointScale(options?: ResolveEmbedPointScaleOptions): number;
/** Apply embed scale to shared point paint (radius only). */
export declare function scaleSharedPointPaintForEmbed(paint: ApplySharedPointPaintOptions, embedScale: number): ApplySharedPointPaintOptions;
export interface SharedPointEmbedLayerOptions {
    map: MapInstance;
    paint: ApplySharedPointPaintOptions;
    glowHitAreaScale: number;
    compactPoints?: boolean;
    embedPointScale?: number;
    referenceHeightPx?: number;
    minScale?: number;
}
/** Resolve embed scale and return scaled paint + glow hit scale. */
export declare function applyEmbedScaleToSharedPointLayerOptions(options: SharedPointEmbedLayerOptions): {
    paint: ApplySharedPointPaintOptions;
    glowHitAreaScale: number;
    embedScale: number;
};
