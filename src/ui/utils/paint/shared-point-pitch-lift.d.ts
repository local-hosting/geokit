/**
 * Pitch-scaled floating-badge lift — angled cameras need more screen-space Y
 * or markers look stuck into building roofs.
 */
import type { MapInstance } from '../../providers/types';
import { type SharedPointLayerIds } from './shared-point-paint';
/**
 * Extra lift multiplier at pitch 90° (sin = 1).
 * At 60° → factor ≈ 1 + boost * 0.866.
 */
export declare const SHARED_POINT_FLOATING_BADGE_PITCH_LIFT_BOOST = 2;
/** 1 at nadir; grows with sin(pitch) so angled cameras raise the badge more. */
export declare function sharedPointFloatingBadgePitchLiftFactor(pitchDegrees: number): number;
/** Scale a token float/selected Y by the current camera pitch. */
export declare function sharedPointFloatingBadgeFloatYForPitch(baseY: number, pitchDegrees: number): number;
/**
 * Keep resting (and settled selection) float height in sync with camera pitch.
 * Shadow stays on the geo point — only badge layers lift.
 */
export declare function attachSharedPointFloatingBadgePitchLift(map: MapInstance, ids: Pick<SharedPointLayerIds, 'pointLayerId'>): () => void;
