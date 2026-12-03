/**
 * Shared point layers + isochrone placeholder + geodesic radius rings.
 */
import { type SharedPointLayerController, type SharedPointLayerControllerOptions } from './shared-point-layer-controller';
export type SharedPointMapLike = {
    getSource?(id: string): unknown;
    getLayer?(id: string): unknown;
    addSource?(id: string, spec: Record<string, unknown>): void;
    addLayer?(layer: Record<string, unknown>, before?: string): void;
};
export type RadiusRingSpec = {
    miles: number;
    fillColor: string;
    fillOpacity: number;
};
export type SharedPointMapOrchestratorOptions = SharedPointLayerControllerOptions & {
    marketSlug: string | (() => string);
    isochroneFillColor: string;
    radiusRings?: readonly RadiusRingSpec[];
    onSelectionCoordsChange?: (coords: {
        lng: number;
        lat: number;
    } | null) => void;
};
export type SharedPointSelectionUpdateMeta = {
    featureId?: string | null;
    properties?: Record<string, unknown> | null;
};
export type SharedPointMapOrchestrator = SharedPointLayerController & {
    getIsochroneSourceId: () => string;
    ensureSelectionLayers: (map: SharedPointMapLike) => void;
    updateSelectionCoords: (coords: {
        lng: number;
        lat: number;
    } | null, meta?: SharedPointSelectionUpdateMeta) => void;
};
export declare function createSharedPointMapOrchestrator(options: SharedPointMapOrchestratorOptions): SharedPointMapOrchestrator;
