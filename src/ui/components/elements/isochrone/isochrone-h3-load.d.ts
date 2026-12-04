/**
 * Lazy loader for isochrone → H3 conversion (pulls @local-hosting/waystone/h3 / h3-js only when render="h3").
 */
import type { ConvertToH3Options } from './isochrone-h3';
export declare function convertIsochroneToH3(featureCollection: GeoJSON.FeatureCollection, resolution: number, options: ConvertToH3Options): Promise<GeoJSON.FeatureCollection>;
