import { type MapWithStyle } from './layer-stack';
import type { SharedPointLayerIds } from '../paint/shared-point-paint';
type GkMapLike = HTMLElement & {
    getMap?: () => MapWithStyle;
};
export type BindGkVenueLayerStackingOptions = {
    venueMarketSlug?: string;
    dmaDataset?: string;
};
export declare function restackVenueLayersAboveDmaFill(map: MapWithStyle, ids: SharedPointLayerIds, dataset?: string): void;
export declare function restackVenueLayersForMarket(map: MapWithStyle, marketSlug: string, dmaDataset?: string): void;
/** Keep venue points above DMA fill; re-run on gk-layer-ready. */
export declare function bindGkVenueLayerStacking(gkMap: GkMapLike, options?: BindGkVenueLayerStackingOptions): () => void;
export {};
