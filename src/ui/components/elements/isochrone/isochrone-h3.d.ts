/**
 * Isochrone H3 conversion (Single Responsibility: polygon → H3 hexagons)
 */
export interface ConvertToH3Options {
    /** Fill color for converted features */
    color: string;
    /** Fill opacity */
    opacity: number;
}
/**
 * Convert isochrone polygon features to H3 hexagons and merge into MultiPolygon.
 * Pure function: no side effects, no element reference.
 */
export declare function convertToH3(featureCollection: GeoJSON.FeatureCollection, resolution: number, options: ConvertToH3Options): GeoJSON.FeatureCollection;
