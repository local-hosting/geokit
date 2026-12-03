import type { MapCameraScopeViewport } from '@local-hosting/waystone/h3/map-camera-scope-cells';
import type { MapViewportSizePx } from '@local-hosting/waystone/h3/map-viewport-h3';
export type ViewScopeCells = {
    inner: string | null;
    outer: string | null;
    source: 'camera' | 'locker-geo-scope' | 'none';
};
/** Pan-lock hover inner + outer at the scope viewport (optional anchor override). */
export declare function viewScopeCells(geoScopeCell: string | null | undefined, scopeViewport: MapCameraScopeViewport | null | undefined, viewportSizePx?: MapViewportSizePx | null, anchorLngLat?: readonly [number, number] | null): ViewScopeCells;
