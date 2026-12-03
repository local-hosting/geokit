/**
 * Spatial index decode and conversion — pulls in @local-hosting/waystone/h3.
 * Import `@local-hosting/waystone/core/spatial/decode` when H3 interop is needed.
 */

export {
  geohashPointToH3Point,
  geohashAreaToH3Area,
  h3PointToGeohashPoint,
  h3AreaToGeohashArea,
} from '../conversion';

export {
  decodePointToCoordinates,
  decodeAreaToCoordinates,
  getBoundsFromPoint,
  getBoundsFromArea,
} from '../universal';
