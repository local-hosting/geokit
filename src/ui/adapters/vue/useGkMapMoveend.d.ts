import { type Ref } from 'vue';
import type { GkMapMoveEndDetail } from '../../utils/map-semantic-events';
export declare function useGkMapMoveend(containerRef: Ref<HTMLElement | null>, handler: (detail: GkMapMoveEndDetail) => void): void;
