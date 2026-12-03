import type { MapInstance } from '../../providers/types';
import type { ApplySharedPointPaintOptions, SharedPointLayerIds } from '../paint/shared-point-paint';
import { type MarkerBodyShape } from './marker-shape';
/** Same shape rules as the floating-badge marker factory (places vs resources). */
export declare function floatingBadgeBodyShapeFromProperties(properties: Record<string, unknown> | null | undefined): MarkerBodyShape;
/** Darkened key fill for lifted selection chrome (body / circle core). */
export declare function floatingBadgeSelectionAccentFromProperties(properties: Record<string, unknown> | null | undefined, fallback: string): string;
export declare function buildFloatingBadgeRoundedChromeOptions(ids: SharedPointLayerIds, paint: Pick<ApplySharedPointPaintOptions, 'selectionGroundBadgeFallbackColor' | 'pointRadiusExpression' | 'strokeWidthExpression' | 'outerStrokeWidthExpression' | 'pointTranslate' | 'selectedTranslate'>): {
    sourceId: string;
    pointLayerId: string;
    fallbackColor: string;
    pointIconTranslate: unknown[];
    pointRadius: unknown[];
    coloredRingWidth: unknown[] | undefined;
    outerStrokeWidth: unknown[] | undefined;
};
export declare function ensureFloatingBadgeSelectionChrome(map: MapInstance, ids: SharedPointLayerIds, paint: Pick<ApplySharedPointPaintOptions, 'selectionGroundBadgeFallbackColor' | 'pointRadiusExpression' | 'strokeWidthExpression' | 'outerStrokeWidthExpression' | 'pointTranslate' | 'selectedTranslate'>): void;
export type FloatingBadgeSelectionChromeOptions = {
    /** Darkened key fill (body / core). */
    accentColor: string;
    /** Resting key on the outer ring — defaults to `accentColor`. */
    outerAccentColor?: string;
    shape: MarkerBodyShape;
};
/** Selected grounded badge: same palette as resting (light core + key ring + white outer). */
export type FloatingBadgeSelectedChromeSpec = {
    accentColor: string;
    outerAccentColor: string;
    white: string;
    selectedRadius: unknown;
    ringWidth: number | unknown[];
    outerStrokeWidth: number;
    outerStrokeWidthExpression: unknown;
    outerDiscRadius: unknown;
};
export declare function buildFloatingBadgeSelectedChromeSpec(accentColor: string, outerAccentColor?: string): FloatingBadgeSelectedChromeSpec;
/**
 * One code path for grounded selection chrome — circle stack (places) or rounded stack (resources).
 * Layer filters scope geometry; this applies the matching paints and glyph scale.
 */
export declare function applyFloatingBadgeSelectionChrome(map: MapInstance, pointLayerId: string, options: FloatingBadgeSelectionChromeOptions): void;
export declare function reapplyFloatingBadgeSelectionChromeIfActive(map: MapInstance, ids: SharedPointLayerIds, paint: Pick<ApplySharedPointPaintOptions, 'ids' | 'selectionGroundBadgeFallbackColor'>): void;
