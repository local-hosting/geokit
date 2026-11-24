/**
 * gk-point without crosswalk-backed accessors (DMA / getFeatureData enrichment).
 * Used by elements-lite/register and other slim embeds.
 */

import { PointSelectRuntime } from './point-select-runtime';
import { installPointFactoryStatics, type PointOptions } from './point-factory-static';
import { registerMarkerCustomElements } from './marker-element-tags';

export type { PointOptions };

export class PointVisualElement extends PointSelectRuntime {}

installPointFactoryStatics(PointVisualElement);

registerMarkerCustomElements(PointVisualElement);