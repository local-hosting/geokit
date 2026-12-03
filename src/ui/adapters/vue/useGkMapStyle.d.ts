import { type ComputedRef, type Ref } from 'vue';
import type { GkMapElement } from '../shared/types';
/** Keep gk-map map-style attribute in sync with a reactive style id/url. */
export declare function useGkMapStyle(mapElement: Ref<GkMapElement | null>, mapStyle: Ref<string> | ComputedRef<string>): void;
