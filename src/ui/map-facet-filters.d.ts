/**
 * Generic MapLibre facet filter expression builders.
 */
export interface FacetFilterConfig {
    /** Property path in GeoJSON feature (e.g., 'brand', 'cohortType', 'region') */
    property: string;
    /** Selected values from the facet (empty array = all selected = no filter) */
    selectedValues: string[];
    /** Optional: value to use when property is missing (e.g., 'retail' for brand, 'Other' for cohort) */
    defaultValue?: string;
    /** Optional: transform values before comparison (e.g., lowercase for region) */
    normalize?: boolean;
    /** Optional: additional value mappings (e.g., 'great lakes' -> 'great-lakes') */
    valueMappings?: Record<string, string[]>;
}
/**
 * Build a generic MapLibre filter expression for any facet
 *
 * @param config - Configuration for the facet filter
 * @returns MapLibre filter expression, or null if no filter should be applied
 *
 * Example:
 *   buildFacetFilterExpression({
 *     property: 'brand',
 *     selectedValues: ['retail', 'brand-b'],
 *   })
 *   // Returns: ['in', ['coalesce', ['get', 'brand'], ''], ['literal', ['retail', 'brand-b']]]
 */
export declare function buildFacetFilterExpression(config: FacetFilterConfig): any[] | null;
/**
 * Build a combined filter expression from multiple facet filters
 * All conditions are ANDed together (feature must match ALL facets)
 */
export declare function buildCombinedFacetFilterExpression(facetConfigs: FacetFilterConfig[]): any[];
