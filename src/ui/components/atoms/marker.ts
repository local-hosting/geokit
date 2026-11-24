/**
 * Map marker — canonical tag `gk-marker` (see `marker-element-tags.ts`).
 *
 * Layer-backed implementation lives under `point/`; `gk-point` is a deprecated alias
 * registered to the same class when the point module loads.
 */

import './point/point';

export {
  PointElement as MarkerElement,
  type PointOptions as MarkerOptions,
} from './point/point';