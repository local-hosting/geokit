export type DocumentEventBinding = {
    type: string;
    listener: EventListener;
    target?: EventTarget;
};
export declare function bindDocumentEvents(bindings: DocumentEventBinding[]): () => void;
