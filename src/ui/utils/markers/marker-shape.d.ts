import type { MapInstance } from '../../providers/types';
/** GeoJSON property for per-feature marker body shape (shared point layers). */
export declare const SHARED_POINT_MARKER_SHAPE_PROPERTY: "_markerShape";
export declare const MARKER_BODY_SHAPES: readonly ["circle", "rounded-rect"];
export type MarkerBodyShape = (typeof MARKER_BODY_SHAPES)[number];
export declare function isMarkerBodyShape(value: string): value is MarkerBodyShape;
export declare function markerBodyShapeFromProperties(properties: Record<string, unknown> | null | undefined): MarkerBodyShape;
/** Circle stack layers — skip features painted by the rounded-rect body symbol. */
export declare function sharedPointCircleBodyFilter(): unknown[];
/** Rounded-rect body symbol layer — only features with `_markerShape: rounded-rect`. */
export declare function sharedPointRoundedRectBodyFilter(): unknown[];
export declare function sharedPointCombineLayerFilters(...filters: Array<unknown[] | null | undefined>): unknown[] | null;
/** Circle badge body layers only — glass (zoomed-out glow) and shadow stay shape-agnostic. */
export declare function sharedPointCircleBodyLayerIds(pointLayerId: string): string[];
/** Selected badge layers that lift together — both shapes, then the glyph. */
export declare function sharedPointSelectionLiftLayerIds(pointLayerId: string): string[];
/**
 * Selected marker draw order, bottom to top — always above every resting marker.
 * Ground shadows stay out of this list: raising them parks the cast on top of the
 * badge (select settles on the selection-source chrome).
 */
export declare function sharedPointSelectionFrontLayerIds(pointLayerId: string): string[];
/** @deprecated Use {@link sharedPointCircleBodyLayerIds} — glow is not circle-scoped. */
export declare function sharedPointCircleStackLayerIds(pointLayerId: string, _glowLayerId?: string): string[];
export declare function sharedPointGroundShadowLayerIds(glowLayerId: string): string[];
/** Best-effort layer filter update when the layer exists (style swaps may fail). */
export declare function trySetLayerFilter(map: MapInstance, layerId: string, filter: unknown[] | null): void;
