import { type GkMapReadyOnceOptions } from '../shared/map-document-events';
export type UseGkMapReadyOnceOptions = GkMapReadyOnceOptions & {
    enabled?: boolean;
};
/** React wrapper for first gk-map-ready (with optional filter + timeout). */
export declare function useGkMapReadyOnce(options: UseGkMapReadyOnceOptions): void;
