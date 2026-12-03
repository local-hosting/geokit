import type { GkMapElement } from '../shared/types';
/** Keep gk-map map-style attribute in sync with a style id/url getter. */
export declare function createGkMapStyle(getMapElement: () => GkMapElement | null, getStyle: () => string): {
    sync(): void;
};
