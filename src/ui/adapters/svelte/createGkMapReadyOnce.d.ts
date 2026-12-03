import { type GkMapReadyOnceOptions } from '../shared/map-document-events';
export type CreateGkMapReadyOnceOptions = GkMapReadyOnceOptions & {
    getEnabled?: () => boolean;
};
/** First gk-map-ready (optional filter + timeout). */
export declare function createGkMapReadyOnce(options: CreateGkMapReadyOnceOptions): {
    start(): void;
    stop(): void;
    destroy(): void;
};
