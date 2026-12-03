/**
 * Layer z-order helpers (Single Responsibility: find insert-before layer ID)
 */
type MapWithStyle = {
    getStyle?: () => {
        layers?: Array<{
            id?: string;
            type?: string;
        }>;
    };
    getLayer?: (id: string) => unknown;
};
/**
 * Find the first circle layer in the style (for inserting fill/line below points).
 */
export declare function findFirstCircleLayer(map: MapWithStyle | null): string | undefined;
/**
 * Resolve the layer ID to insert before (explicit beforeLayerId or first circle for fill/line).
 */
export declare function findBeforeLayerId(map: MapWithStyle | null, options: {
    beforeLayerId?: string;
    layerType?: string;
}): string | undefined;
export {};
