/**
 * Wire CDN JWT + stacking on declarative gk-layer[dataset=dma] maps.
 */
export type GkDmaLayerBindDeps = {
    ensureCdnAccess: () => Promise<boolean>;
    wireJwtOnMap: (gkMap: unknown) => Promise<void>;
    bindLayerStacking: (gkMap: unknown) => void;
    findDmaLayer: (gkMap: unknown) => unknown;
    onCdnReadyEvent: string;
    traceLog?: (stage: string, detail?: Record<string, unknown>) => void;
    warnLog?: (message: string, detail?: Record<string, unknown>) => void;
};
export declare function createGkDmaLayerBinder(deps: GkDmaLayerBindDeps): {
    bindMap: (gkMap: unknown) => Promise<boolean>;
    attach: () => void;
    detach: () => void;
    setBoundMap: (gkMap: unknown) => void;
};
