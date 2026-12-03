export type GkLayerEventHandlers = Record<string, (event: Event) => void>;
/** Bind events on a descendant gk-layer inside a root element. */
export declare function useGkLayerEvents(root: HTMLElement | null, selector: string, handlers: GkLayerEventHandlers): void;
