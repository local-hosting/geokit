import { type GkPointEventHandlers } from '../../utils/map-events';
/**
 * Bind gk-point-* handlers for every gk-map inside a container.
 * Rewires on ready + unfreeze; unbinds on unload.
 */
export declare function bindGkMapPointEventsLifecycle(container: HTMLElement | null, handlers: GkPointEventHandlers): () => void;
