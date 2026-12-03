import { type ComputedRef, type Ref } from 'vue';
import { type GkMapReadyOnceOptions } from '../shared/map-document-events';
export type UseGkMapReadyOnceOptions = Omit<GkMapReadyOnceOptions, 'onReady'> & {
    onReady: (event: Event) => void;
    enabled?: Ref<boolean> | ComputedRef<boolean> | boolean;
};
/** Vue wrapper for first gk-map-ready (with optional filter + timeout). */
export declare function useGkMapReadyOnce(options: UseGkMapReadyOnceOptions): {
    stop: () => void;
    listen: () => void;
};
