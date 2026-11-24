/**
 * gk-point with crosswalk-backed accessors (DMA, shared point-layer features).
 */

import { PointAccessorsApi } from './point-accessors-api';
import { installPointFactoryStatics, type PointOptions } from './point-factory-static';
import { registerMarkerCustomElements } from './marker-element-tags';

export type { PointOptions };

export class PointElement extends PointAccessorsApi {}

installPointFactoryStatics(PointElement);

registerMarkerCustomElements(PointElement);