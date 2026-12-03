/** Document-level gk-map event subscriptions. */
export declare function onGkMapReadyDocument(handler: (event: Event) => void, target?: EventTarget): () => void;
export type GkMapReadyOnceOptions = {
    onReady: (event: Event) => void;
    filter?: (event: Event) => boolean;
    timeoutMs?: number;
    target?: EventTarget;
};
/** First matching gk-map-ready (optional timeout fallback). */
export declare function onGkMapReadyOnce(options: GkMapReadyOnceOptions): () => void;
