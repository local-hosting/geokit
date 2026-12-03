/**
 * Heal glow + selection-ring layers after MapTiler helpers.addPoint skips them.
 */
import type { MapInstance } from '../../providers/types';
import type { ApplySharedPointPaintOptions, SharedPointLayerIds } from '../paint/shared-point-paint';
export interface EnsureSharedPointLayerSetHealedOptions {
    paint?: ApplySharedPointPaintOptions;
    selectionRingColor?: string;
    selectionPointStrokeWidth?: number;
    glowColorFallback?: string;
    /** Hover glow opacity when feature-state hover paint is preserved during heal/resync. */
    glowHoverOpacity?: number;
    /** When false, heal applies static glow paint only. Default true. */
    useFeatureStateHover?: boolean;
    pointOpacity?: number | unknown[];
    glowHitAreaScale?: number;
    maxAttempts?: number;
    attemptDelayMs?: number;
    resyncOnStyleData?: boolean;
}
export declare function isSharedPointLayerSetFullyComplete(map: MapInstance, ids: SharedPointLayerIds): boolean;
export declare function resolveSharedPointLayerIdForSource(map: MapInstance, sourceId: string): string | undefined;
export declare function syncSharedPointGlowPaint(map: MapInstance, ids: SharedPointLayerIds, options?: EnsureSharedPointLayerSetHealedOptions): Promise<boolean>;
export declare function syncSharedPointSelectionRingPaint(map: MapInstance, ids: SharedPointLayerIds, options?: EnsureSharedPointLayerSetHealedOptions): Promise<boolean>;
export declare function ensureSharedPointLayerSetHealed(map: MapInstance, ids: SharedPointLayerIds, options?: EnsureSharedPointLayerSetHealedOptions): Promise<boolean>;
