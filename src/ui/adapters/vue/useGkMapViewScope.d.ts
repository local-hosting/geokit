import { type ComputedRef, type Ref, type ShallowRef } from 'vue';
import type { MapCameraScopeViewport } from '@local-hosting/waystone/h3/map-camera-scope-cells';
import type { MapViewportSizePx } from '@local-hosting/waystone/h3/map-viewport-h3';
import type { ViewScopeCells } from '../../map-view-scope/resolve-map-view-scope-cells';
export type UseGkMapViewScopeOptions = {
    gkMapEl: Ref<HTMLElement | null>;
    geoScopeCell: Ref<string | null | undefined>;
    savedCamera: Ref<MapCameraScopeViewport | null | undefined>;
    liveCamera: Ref<MapCameraScopeViewport | null | undefined>;
    viewDirty: Ref<boolean>;
    controlsEnabled: Ref<boolean> | ComputedRef<boolean>;
    theme: Ref<string> | ComputedRef<string>;
    accentHex?: Ref<string | null | undefined> | ComputedRef<string | null | undefined>;
    /** Live map canvas size — outer shell fits the visible map frame when set. */
    viewportSizePx?: Ref<MapViewportSizePx | null | undefined>;
    /** Save-hover / live pointer anchor for hover `gk-h3` pair (lng, lat). */
    tentativeAnchorLngLat?: Ref<readonly [number, number] | null | undefined>;
    /** When false, skip pointer hover on the save control (click-to-arm hosts). */
    trackSaveControlHover?: boolean;
};
export type UseGkMapViewScopeReturn = {
    savePreviewHover: Ref<boolean>;
    committedScopeViewport: ComputedRef<MapCameraScopeViewport | null>;
    innerH3Cell: ComputedRef<string | null>;
    outerH3Cell: ComputedRef<string | null>;
    tentativeInnerH3Cell: ComputedRef<string | null>;
    tentativeOuterH3Cell: ComputedRef<string | null>;
    showCommittedScopeOverlays: ComputedRef<boolean>;
    showTentativeScopePreview: ComputedRef<boolean>;
    showViewActions: ComputedRef<boolean>;
    viewActionsJson: ComputedRef<string>;
    committedInnerGkH3El: ShallowRef<HTMLElement | null>;
    committedOuterGkH3El: ShallowRef<HTMLElement | null>;
    tentativeInnerGkH3El: ShallowRef<HTMLElement | null>;
    tentativeOuterGkH3El: ShallowRef<HTMLElement | null>;
    scopeSource: ComputedRef<ViewScopeCells['source']>;
    previewScopeSource: ComputedRef<ViewScopeCells['source']>;
    clearSavePreviewHover: () => void;
};
/**
 * Map view-scope UI: save/snap control visibility, committed vs tentative `gk-h3` overlays.
 * Persistence stays in the host (`commit` / `revert` handlers on `gk-control-actions`).
 */
export declare function useGkMapViewScope(options: UseGkMapViewScopeOptions): UseGkMapViewScopeReturn;
