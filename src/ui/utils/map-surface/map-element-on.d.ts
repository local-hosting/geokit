/**
 * Lifecycle-safe map listeners on gk-map — map.on ergonomics over gk-map-* DOM events.
 */
import type { GkMapClickDetail, GkMapMoveEndDetail } from './map-semantic-events';
export type GkMapListenEvent = 'moveend' | 'click';
export type GkMapEventDetailMap = {
    moveend: GkMapMoveEndDetail;
    click: GkMapClickDetail;
};
export type GkMapEventHandler<E extends GkMapListenEvent> = (detail: GkMapEventDetailMap[E]) => void;
/** Subscribe to a map event on gk-map (backed by gk-map-moveend / gk-map-click). */
export declare function onGkMapEvent<E extends GkMapListenEvent>(element: HTMLElement, event: E, handler: GkMapEventHandler<E>): () => void;
/** Unsubscribe a handler previously passed to onGkMapEvent or gk-map.on. */
export declare function offGkMapEvent<E extends GkMapListenEvent>(element: HTMLElement, event: E, handler: GkMapEventHandler<E>): void;
