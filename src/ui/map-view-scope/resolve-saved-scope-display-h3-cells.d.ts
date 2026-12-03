import { type MapScopeHoverH3Cells } from '@local-hosting/waystone/h3/map-scope-hover-h3-cells';
import type { MapCameraScopeViewport } from '@local-hosting/waystone/h3/map-camera-scope-cells';
/** Committed map scope overlays — saved inner from locker + matching hover outer parent. */
export declare function resolveSavedScopeDisplayH3Cells(savedGeoScopeCell: string | null | undefined, viewport: MapCameraScopeViewport | null | undefined, anchorLngLat: readonly [number, number] | null): MapScopeHoverH3Cells | null;
