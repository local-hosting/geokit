/**
 * Map Collection Component
 *
 * Manages a pool of map instances. Only keeps poolSize maps active at a time.
 * LAZY freezing - only freezes maps when we need room for a new visible map.
 */
import { MapCollectionObservers } from './map-collection-observers';
export declare class MapCollectionElement extends MapCollectionObservers {
    refresh(): void;
    /**
     * Sync activeCount with actual map states
     * Call this after external operations that may have frozen maps directly
     * (e.g., when switching views and freezing all maps)
     */
    syncActiveCount(): void;
    /**
     * Freeze all active maps in the collection
     * Returns a promise that resolves when all maps are frozen
     */
    freezeAll(): Promise<void>;
}
