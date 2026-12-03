/**
 * MapLibre's compass control adds non-passive `touchmove` on the window for drag-to-rotate.
 * Default the compass off on coarse pointers (touch) unless the host opts in explicitly.
 */
export declare function resolveNavigationShowCompass(attributePresent: boolean, attributeValue: boolean): boolean;
