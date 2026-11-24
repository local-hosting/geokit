/**
 * Generic Layer Styling Utilities
 *
 * Zoom-based interpolation expressions and layer creation patterns for MapLibre.
 * Use these utilities to create consistent, scalable point and glow layers.
 */

import type { MapInstance } from '../../../../../../providers/types';
import type { Feature } from '@local-hosting/geokit/core/types';
import { getFeatureId } from '@local-hosting/geokit/core/geojson';
import { getCSSVariable, getCSSVariableNumber } from '../../../../../foundation/map-surface/theme';
import { debug } from '../../../../../foundation/map-surface/logger';
import { HOVER_CONFIG, type HoverStateHandlers } from '../../../../../foundation/map-surface/feature-state-hover';
import {
  buildSharedPointFeatureStateHoverPaint,
  expandInterpolateCaseMultiply,
} from '../../paint/shared-point-paint';
import { resolveSharedPointLayerIdForSource } from '../../shared-points/shared-point-heal';

// ============================================================================
// Types
// ============================================================================
export * from './types';
export * from './category-expressions';
export * from './circle-glow';
export * from './shared-point-layers';
export * from './glow-point-api';
