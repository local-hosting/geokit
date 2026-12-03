import type { FeatureCollection, Position } from 'geojson';

export type WayfindingTravelMode = 'driving' | 'walking' | 'cycling';

export type WayfindingRequest = {
  waypoints: Position[];
  mode: WayfindingTravelMode;
  alternatives?: boolean;
  departureTime?: string;
};

export type WayfindingRoute = {
  geometry: FeatureCollection | null;
  durationSeconds?: number;
  distanceMeters?: number;
  provider?: string;
  raw?: unknown;
};

export type IsochroneRequest = {
  origin: Position;
  timeMinutes: number[];
  mode: WayfindingTravelMode;
  render: 'polygon' | 'h3';
  h3Resolution?: number;
};

export type IsochroneResult = {
  geometry: FeatureCollection | null;
  timeMinutes: number;
  provider?: string;
  raw?: unknown;
};

export type WayfindingCapabilityErrorCode =
  | 'providerUnavailable'
  | 'unsupportedMode'
  | 'invalidRequest';

export class WayfindingCapabilityError extends Error {
  constructor(
    public readonly code: WayfindingCapabilityErrorCode,
    message: string,
  ) {
    super(message);
    this.name = 'WayfindingCapabilityError';
  }
}

export function validateWayfindingRequest(request: WayfindingRequest): void {
  if (request.waypoints.length < 2) {
    throw new WayfindingCapabilityError('invalidRequest', 'At least two waypoints are required');
  }
  for (const point of request.waypoints) {
    if (
      !Array.isArray(point) ||
      point.length < 2 ||
      !Number.isFinite(point[0]) ||
      !Number.isFinite(point[1]) ||
      point[0]! < -180 ||
      point[0]! > 180 ||
      point[1]! < -90 ||
      point[1]! > 90
    ) {
      throw new WayfindingCapabilityError('invalidRequest', 'Waypoint is outside WGS84 bounds');
    }
  }
}
