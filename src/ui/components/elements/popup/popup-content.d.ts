/**
 * Popup content builders (Single Responsibility: build DOM for popup body)
 */
import type { PointPopupProperties, PopupContentOptions, PopupTag } from '@local-hosting/waystone/core/types';
/**
 * Build popup content DOM with title and ID tags (native DOM only, safe from Vue reactivity).
 */
export declare function buildPopupContent(title?: string, properties?: PointPopupProperties): HTMLElement;
/**
 * Build popup content with generic headline, subhead, tags, actions (Open/Closed for extension).
 */
export declare function buildPopupContentGeneric(options: PopupContentOptions): HTMLElement;
/**
 * Add tags to an existing popup DOM (e.g. async demographics).
 */
export declare function addTagsToPopup(popup: {
    getElement?: () => HTMLElement | undefined;
}, tags: Array<PopupTag | string>): void;
