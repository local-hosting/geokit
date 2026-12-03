/**
 * Base Control Component
 *
 * Base class for all control components
 * Provides common utilities for attribute handling
 */
import { MapChildElement } from './map-child-element';
/**
 * Base class for all map control components
 * Extends MapChildElement to find parent map and handle lifecycle
 */
export declare class BaseControl extends MapChildElement {
    /**
     * Get a boolean attribute value.
     * @param defaultWhenAbsent — value when the attribute is missing (show-compass defaults true)
     */
    protected getBooleanAttribute(name: string, defaultWhenAbsent?: boolean): boolean;
    /**
     * Handle attribute changes that require control recreation
     * Common pattern used by navigation, fullscreen, and geolocate controls
     *
     * @param booleanDefaults — for boolean attrs, skip recreate when parsed value is unchanged
     *   (e.g. null → "true" for default-true attrs)
     */
    protected handleRecreateableAttributeChange(name: string, oldValue: string | null, newValue: string | null, recreateableAttributes: string[], booleanDefaults?: Record<string, boolean>): void;
    /**
     * Check if control is ready for operations
     */
    protected isControlReady(): boolean;
}
