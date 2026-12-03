import type { MapInstance } from '../../providers/types';
import type { ApplySharedPointPaintOptions, SharedPointLayerIds } from '../paint/shared-point-paint';
import { sharedPointSelectionLiftLayerIds } from './marker-shape';
export type FloatingBadgeStack = {
    /** Soft circle ground glow — casts for every marker shape. */
    shadow: readonly string[];
    /** Circle floating badge (places). */
    circleBody: readonly string[];
    /** Rounded-rect chrome on the main source (resources). */
    roundedResting: readonly string[];
    /** Circle selection chrome (places). */
    selectionCircle: readonly string[];
    /** Rounded-rect selection chrome (resources). */
    selectionRounded: readonly string[];
    /** Selected badge layers (both shapes + glyph) that lift together; shadows stay grounded. */
    selectionLift: readonly string[];
    /** Hover + ring helpers shared by both shapes. */
    interaction: readonly string[];
    /** Full stack for inventory / teardown. */
    all: readonly string[];
};
export declare function floatingBadgeRoundedRestingLayerIds(pointLayerId: string): string[];
export declare function floatingBadgeSelectionRoundedLayerIds(pointLayerId: string): string[];
export declare const floatingBadgeSelectionLiftLayerIds: typeof sharedPointSelectionLiftLayerIds;
/** Set the selected badge's screen offset on every lift layer, circle or symbol alike. */
export declare function setFloatingBadgeSelectionLift(map: MapInstance, ids: Pick<SharedPointLayerIds, 'pointLayerId'>, translate: [number, number] | unknown[]): void;
export declare function buildFloatingBadgeStack(ids: SharedPointLayerIds): FloatingBadgeStack;
/** Shape split — badge bodies by shape; soft circle glow casts for every marker. */
export declare function syncFloatingBadgeStackShapeFilters(map: MapInstance, ids: SharedPointLayerIds): void;
/** Shape filters after layer heal — keep the selected feature off the resting stack. */
export declare function syncFloatingBadgeStackFilters(map: MapInstance, ids: SharedPointLayerIds, promoteId?: string): void;
export type EnsureFloatingBadgeMarkerStackOptions = {
    map: MapInstance;
    ids: SharedPointLayerIds;
    paint: ApplySharedPointPaintOptions;
    /** Feature property for selection exclusion filters (e.g. `mapPromoteId`). */
    promoteId?: string;
    setupCircleChrome: (map: MapInstance, ids: SharedPointLayerIds, paint: ApplySharedPointPaintOptions) => Promise<void>;
};
/** Mount circle + rounded stacks, glyphs, and shape filters for the floating-badge factory. */
export declare function ensureFloatingBadgeMarkerStack(options: EnsureFloatingBadgeMarkerStackOptions): Promise<void>;
/** Paint sync for both geometry stacks from one marker paint config. */
export declare function applyFloatingBadgeMarkerStackPaint(map: MapInstance, ids: SharedPointLayerIds, paint: ApplySharedPointPaintOptions, applyCirclePaint: (map: MapInstance, paint: ApplySharedPointPaintOptions) => void): void;
