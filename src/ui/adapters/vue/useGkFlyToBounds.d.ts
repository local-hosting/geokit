import { type Ref } from 'vue';
import { type GkFlyToBoundsDetail } from '../shared/fly-to-bounds-events';
export declare function useGkFlyToBounds(sourceId: Ref<string>, onFly: (detail: GkFlyToBoundsDetail) => void): void;
export { dispatchGkFlyToBounds } from '../shared/fly-to-bounds-events';
