/**
 * gk-map shared point layer event wiring — framework-agnostic.
 */
export interface GkPointEventDetail {
    lngLat?: {
        lng: number;
        lat: number;
    };
    features?: Array<{
        id?: string | number;
        properties?: Record<string, unknown>;
        geometry?: {
            type?: string;
            coordinates?: number[];
        };
    }>;
    sourceId?: string;
    map?: unknown;
    /** gk-map element that dispatched the event (preferred for routing). */
    element?: HTMLElement;
}
/** `gk-map-click` that hit no shared-point marker. */
export interface GkBackgroundClickDetail {
    lngLat?: {
        lng: number;
        lat: number;
    };
    map?: unknown;
    element?: HTMLElement;
    originalEvent?: Event;
}
export interface GkPointEventHandlers {
    onClick?: (detail: GkPointEventDetail) => void | Promise<void>;
    /** Map clicked off every marker — e.g. clear the selection. */
    onBackgroundClick?: (detail: GkBackgroundClickDetail) => void;
    onHover?: (detail: GkPointEventDetail) => void;
    onHoverEnd?: (detail: GkPointEventDetail) => void;
    onFocus?: (event: Event) => void;
    onBlur?: (event: Event) => void;
}
/** True when the event belongs to this gk-map (element identity beats map ref). */
export declare function eventMatchesGkMap(detail: GkPointEventDetail, gkMap: HTMLElement | null | undefined): boolean;
/** Bind gk-point-* events on a gk-map element; returns teardown. */
export declare function bindGkPointLayerEvents(gkMap: HTMLElement, handlers: GkPointEventHandlers, options?: {
    mapInstance?: unknown;
    targetGkMap?: HTMLElement;
}): () => void;
export interface DebouncedHoverStateHandlers {
    onHover?: (payload: GkPointEventDetail, sourceId: string) => void;
    onHoverEnd?: () => void;
    hoverDebounceMs?: number;
}
/** Generic debounced hover state for shared point layers. */
export declare function createDebouncedHoverState(handlers?: DebouncedHoverStateHandlers): {
    onHover: (payload: GkPointEventDetail, sourceId: string) => void;
    onHoverEnd: () => void;
    cleanup: () => void;
};
