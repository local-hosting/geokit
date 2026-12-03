import type { MapInstance } from '../../providers/types';
import { SHARED_POINT_BADGE_ICON_PROPERTY } from './shared-point-badge-constants';
export { SHARED_POINT_BADGE_ICON_PROPERTY };
export type BadgeIconImageLike = {
    width: number;
    height: number;
    data: ArrayBufferView | ImageData;
};
export type RegisterBadgeIconImageOptions = {
    sdf?: boolean;
    pixelRatio?: number;
};
export declare function sharedPointPointBadgeIconLayerId(pointLayerId: string): string;
export declare function sharedPointSelectionBadgeIconLayerId(pointLayerId: string): string;
export { SHARED_POINT_BADGE_ICON_DISK_FILL, sharedPointBadgeIconSizeExpression, sharedPointBadgeIconSizeForGlyphDiskExpression, } from './shared-point-badge-icon-sizing';
/** Circle layers that must sit under the badge symbol glyph. */
export declare function sharedPointBadgeDiskLayerIds(pointLayerId: string): string[];
/** Glyphs above their badge disks; the selected marker above every resting marker. */
export declare function raiseSharedPointBadgeIconLayersOnTop(map: MapInstance, pointLayerId: string): void;
export declare function registerBadgeIconImage(map: MapInstance, id: string, image: BadgeIconImageLike, options?: RegisterBadgeIconImageOptions): void;
export type EnsureSharedPointBadgeIconLayersOptions = {
    sourceId: string;
    pointLayerId: string;
    /** Resting badge float translate (zoom expression). */
    pointIconTranslate?: [number, number] | unknown[];
    /** Selection badge lift translate (zoom expression or screen offset). */
    selectionIconTranslate?: [number, number] | unknown[];
};
export declare function ensureSharedPointBadgeIconLayers(map: MapInstance, options: EnsureSharedPointBadgeIconLayersOptions): void;
/** Match glyph lift to the live selection badge `circle-translate` (not ground anchor). */
export declare function syncBadgeIconTranslate(map: MapInstance, pointLayerId: string): void;
/** Keep selection glyph lift in sync with circle badge translate animation. */
export declare function syncSelectionBadgeIconTranslate(map: MapInstance, pointLayerId: string, translate: [number, number] | unknown[]): void;
/** @deprecated Use `syncBadgeIconTranslate`. */
export declare const healSharedPointBadgeIconTranslate: typeof syncBadgeIconTranslate;
