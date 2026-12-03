/** Badge translate and ring-color animation. */
import type { MapInstance } from '../../../../providers/types';
import { type HoverRingColorTarget } from './animation-state';
export declare function cancelHoverBadgeRingColorAnimation(map: MapInstance, pointLayerId: string): void;
/** Ease badge ring between resting key color and lit hover tint. */
export declare function animateSharedPointHoverBadgeRingColor(map: MapInstance, pointLayerId: string, options: {
    from: string;
    to: string;
    target?: HoverRingColorTarget;
    durationMs?: number;
    onFrame?: (color: string) => void;
    onDone?: () => void;
}): void;
export declare function setSelectionBadgeTranslate(map: MapInstance, pointLayerId: string, translate: [number, number] | unknown[]): void;
export declare function cancelHoverBadgeAnimation(map: MapInstance, pointLayerId: string): void;
export declare function cancelSelectionBadgeAnimation(map: MapInstance, pointLayerId: string): void;
/** Ease hover-overlay badge between rest and hover height. */
export declare function animateSharedPointHoverBadgeTranslate(map: MapInstance, pointLayerId: string, options: {
    from: [number, number];
    to: [number, number];
    durationMs?: number;
    onDone?: () => void;
}): void;
/** Token float/selected Y scaled by camera pitch (matches resting pitch-lift). */
export declare function sharedPointSelectionBadgeTranslateForPitch(token: [number, number], pitchDegrees: number): [number, number];
/**
 * Same screen offset the resting badge uses right now (pitch + zoom).
 * Full token Y without zoom scaling jumps the badge on click at mid zoom.
 */
export declare function sharedPointSelectionBadgeTranslateForCamera(token: [number, number], pitchDegrees: number, zoom: number): [number, number];
/** Same zoom expression resting badges use — avoids numeric/expression mismatch jumps. */
export declare function sharedPointSelectionBadgeTranslateExpression(token: [number, number], pitchDegrees: number): unknown[];
/** Ease selection badge from resting height down to selected (or custom from/to). */
export declare function animateSharedPointSelectionBadgeTranslate(map: MapInstance, pointLayerId: string, options?: {
    from?: [number, number];
    to?: [number, number];
    durationMs?: number;
    onDone?: () => void;
}): void;
