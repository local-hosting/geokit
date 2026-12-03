import { describe, expect, it } from 'vitest';
import {
  IsochroneDrawParseError,
  parseIsochroneDrawParams,
} from '../../utils/isochrone';

describe('isochrone draw params', () => {
  it('applies defaults and validates a complete request', () => {
    expect(parseIsochroneDrawParams({
      lat: 37.5,
      lng: -85.5,
      sourceId: 'selection',
    })).toMatchObject({
      lat: 37.5,
      lng: -85.5,
      sourceId: 'selection',
      time: 15,
      mode: 'driving',
      render: 'polygon',
      h3Resolution: 7,
    });
  });

  it('rejects invalid travel and coordinate values', () => {
    expect(() => parseIsochroneDrawParams({
      lat: 91,
      lng: -85,
      sourceId: 'selection',
    })).toThrow(IsochroneDrawParseError);
    expect(() => parseIsochroneDrawParams({
      lat: 37,
      lng: -85,
      sourceId: 'selection',
      mode: 'flight',
    })).toThrow(IsochroneDrawParseError);
  });
});
