/**
 * True when `host` sits under a registered `gk-map-collection` custom element.
 * An unupgraded `<gk-map-collection>` tag must not defer map init (maps would stay blank).
 */
export declare function isUpgradedMapCollectionAncestor(host: Element, getCollectionCtor?: () => CustomElementConstructor | undefined): boolean;
