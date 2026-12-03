import type { MapInstance } from '../../providers/types';
import type { ApplySharedPointPaintOptions, SharedPointLayerIds } from '../paint/shared-point-paint';
import type { MarkerBodyShape } from './marker-shape';
import { type MarkerPreset } from './factory';
import { SHARED_POINT_BADGE_ICON_PROPERTY } from '../paint/shared-point-badge-constants';
export type BadgeKind = 'place' | 'resource';
export declare function sharedPointBadgeVariantFromProperties(properties: Record<string, unknown> | null | undefined): BadgeKind;
export declare function sharedPointBadgeShapeFromProperties(properties: Record<string, unknown> | null | undefined): MarkerBodyShape;
export declare const badgePreset: MarkerPreset<BadgeKind, SharedPointLayerIds, ApplySharedPointPaintOptions>;
export declare function createBadgeMarker(options: {
    ids: SharedPointLayerIds;
    fallbackColor: string;
    colorProperty?: string;
    themeElement?: Element | null;
}): import("./factory").Marker<BadgeKind, SharedPointLayerIds, ApplySharedPointPaintOptions>;
export type SyncBadgeChromeOptions = {
    keyColor: string;
    properties?: Record<string, unknown> | null;
    /** @deprecated Pass `properties` — shape comes from the marker factory. */
    badgeGlyph?: boolean;
};
export declare function syncBadgeChrome(map: MapInstance, pointLayerId: string, options: SyncBadgeChromeOptions): void;
export { SHARED_POINT_BADGE_ICON_PROPERTY };
