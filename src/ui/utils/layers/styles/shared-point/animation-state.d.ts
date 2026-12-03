import type { MapInstance } from '../../../../providers/types';
export type HoverRingColorTarget = 'hover' | 'selection';
export declare const selectionBadgeAnimByMap: WeakMap<MapInstance, Map<string, number>>;
export declare const hoverBadgeAnimByMap: WeakMap<MapInstance, Map<string, number>>;
export declare const hoverRingColorAnimByMap: WeakMap<MapInstance, Map<string, number>>;
