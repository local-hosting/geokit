/** CONUS hero map bounds + optional intro zoom animation. */
export declare const HERO_CONUS_BOUNDS: [[number, number], [number, number]];
type MapBoundsLike = {
    setMinZoom?: (zoom: number) => void;
    setMaxBounds?: (bounds: [[number, number], [number, number]]) => void;
    easeTo?: (opts: {
        zoom?: number;
        duration?: number;
    }) => void;
};
export declare function applyHeroConusBounds(map: MapBoundsLike | null | undefined, options?: {
    minZoom?: number;
    animateToZoom?: number;
    animate?: boolean;
}): void;
export {};
