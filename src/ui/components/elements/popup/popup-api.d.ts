/**
 * Popup static API (Single Responsibility: create, show, close popups on a map)
 */
import type { StyledPopupOptions, PointPopupProperties, PopupContentOptions } from '@local-hosting/waystone/core/types';
import { type PopupCloseReason } from '../../../utils/popup-close-reason';
export declare function createPopupWithProvider(provider: any, options?: StyledPopupOptions): any;
export declare function createPopup(options?: StyledPopupOptions): any;
export declare function createStyledPopup(options?: StyledPopupOptions): any;
export declare function closeAllPopups(map: any): void;
export declare function determineAnchor(map: any, lngLat: {
    lng: number;
    lat: number;
}): 'top' | 'bottom';
export declare function stylePopupElement(popupElement: HTMLElement, anchor: 'top' | 'bottom'): void;
export declare function showPointPopup(popup: any, map: any, lngLat: {
    lng: number;
    lat: number;
}, title?: string, properties?: PointPopupProperties, provider?: any, closeButton?: boolean): any;
export declare function showPopupGeneric(map: any, lngLat: {
    lng: number;
    lat: number;
}, options: PopupContentOptions, closeButton?: boolean): any;
export declare function addTagsToPopup(popup: any, tags: Array<{
    label?: string;
    value: string;
} | string>): void;
export declare function fadeOutPopup(popup: any, onComplete?: () => void, reason?: PopupCloseReason): void;
export declare function closePopup(popup: any): Promise<void>;
