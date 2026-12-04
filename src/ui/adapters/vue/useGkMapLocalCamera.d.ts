import type { MapLocalPersistScope } from '@local-hosting/waystone/core/contract/offline';
import { type Ref } from 'vue';
import type { GkMapElement } from '../shared/types';
export type UseGkMapLocalCameraOptions = {
    mapId: string;
    mapElement: Ref<GkMapElement | null>;
    isReady: Ref<boolean>;
    persistScope?: MapLocalPersistScope;
    /** When true, applies the last stored frame after the map becomes ready. */
    restoreOnReady?: boolean;
    debounceMs?: number;
};
/** Persist gk-map camera to `MapLocalStore` and optionally restore on ready (same `mapId` across routes). */
export declare function useGkMapLocalCamera(options: UseGkMapLocalCameraOptions): void;
