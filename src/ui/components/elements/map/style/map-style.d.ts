/**
 * Map style validation and style-image-missing (Single Responsibility)
 */
type MapStyleLike = {
    setStyle?: (style: string | object, options?: object) => void;
    getStyle?: () => {
        name?: string;
    } | string | undefined;
    isStyleLoaded?: () => boolean;
    once?: (event: string, fn: () => void) => void;
    on?: (event: string, fn: (e: {
        id: string;
    }) => void) => void;
    addImage?: (id: string, image: {
        width: number;
        height: number;
        data: Uint8ClampedArray;
    }) => void;
    hasImage?: (id: string) => boolean;
};
/**
 * Check current style and replace if deprecated/invalid. Safe to call repeatedly.
 */
export declare function checkAndUpdateStyle(map: MapStyleLike | null, apiKey: string, provider?: string): void;
/**
 * Ensure valid style after load: wait for load then run checkAndUpdateStyle.
 */
export declare function ensureValidMapStyleAfterLoad(map: MapStyleLike | null, apiKey: string, onCheckAndUpdate: () => void): void;
/**
 * Create handler for styleimagemissing (1x1 transparent placeholder). Caller attaches to map and stores handler for teardown.
 */
export declare function createStyleImageMissingHandler(map: MapStyleLike | null): ((e: {
    id: string;
}) => void) | null;
export {};
