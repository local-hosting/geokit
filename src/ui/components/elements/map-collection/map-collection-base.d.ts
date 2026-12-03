/**
 * Map Collection Component
 *
 * Manages a pool of map instances. Only keeps poolSize maps active at a time.
 * LAZY freezing - only freezes maps when we need room for a new visible map.
 */
import { BaseElement } from '../../base-element';
import { type MapElement } from '../map/map';
interface SlotInfo {
    slotElement: HTMLElement;
    mapElement: MapElement;
    isActive: boolean;
    isVisible: boolean;
    isActivating: boolean;
    failCount: number;
    lastFailTime: number;
    activationStartTime: number;
    lastHealthCheckAttempt: number;
    /** When we first saw placeholder with no map instance (avoid resetting during createMap()) */
    firstSeenNoMapInstanceAt: number;
    /** When we first saw "Restoring..." with map instance but !isInitialized (reset after 5s) */
    firstSeenRestoringAt: number;
}
export declare class MapCollectionBase extends BaseElement {
    static observedAttributes: string[];
    protected slots: SlotInfo[];
    protected poolSize: number;
    protected activeCount: number;
    protected initialized: boolean;
    protected intersectionObserver: IntersectionObserver | null;
    protected mutationObserver: MutationObserver | null;
    protected viewportPadding: number;
    protected _apiKey: string | null;
    protected _accessToken: string | null;
    protected _provider: string | null;
    protected _mapStyle: string | null;
    protected _minZoom: number | null;
    protected _maxZoom: number | null;
    protected scrollDebounceTimer: ReturnType<typeof setTimeout> | null;
    protected handleNewMapsRafId: number | null;
    protected handleNewMapsDelayId: ReturnType<typeof setTimeout> | null;
    protected isProcessing: boolean;
    protected pendingReprocess: boolean;
    protected healthCheckInterval: ReturnType<typeof setInterval> | null;
    protected wasHidden: boolean;
    protected _unfreezeHandler: ((e: Event) => void) | null;
    protected _stuckOrFailedHandler: ((e: Event) => void) | null;
    protected lastIntersectionTime: number;
    protected intersectionChangeCount: number;
    protected isScrolling: boolean;
    protected suppressActivationUntil: number;
    /** Serialize pool slot reservation to avoid exceeding WebGL context budget under parallel activation. */
    protected _poolLock: Promise<void>;
    constructor();
    connectedCallback(): Promise<void>;
    disconnectedCallback(): void;
    attributeChangedCallback(name: string, _oldValue: string | null, newValue: string | null): void;
    get apiKey(): string | null;
    get accessToken(): string | null;
    get basemapProvider(): string | null;
    get mapStyle(): string | null;
    get minZoom(): number | null;
    get maxZoom(): number | null;
    /** Effective pool cap based on browser WebGL context budget (MapTiler uses ~2 contexts per map). */
    protected get effectivePoolSize(): number;
    /** Run fn exclusively — prevents parallel activateSlot from oversubscribing the pool. */
    protected runPoolExclusive<T>(fn: () => Promise<T>): Promise<T>;
    protected initialize(): Promise<void>;
    /**
     * IntersectionObserver ONLY updates visibility state
     * Activation is DEBOUNCED - waits for scrolling to stop
     * Uses scroll velocity detection to extend debounce during rapid scrolling
     */
    protected setupIntersectionObserver(): void;
    /** True when the collection is not on screen (e.g. view switch). Don't freeze or activate. */
    protected isCollectionHidden(): boolean;
    protected getAllSlots(): SlotInfo[];
    protected getManySlots(predicate: (s: SlotInfo) => boolean): SlotInfo[];
    protected getOneSlot(predicate: (s: SlotInfo) => boolean): SlotInfo | undefined;
    /** Deactivate slot and schedule retry after delayMs. Use for stuck/failed maps. */
    protected resetSlotAndRetry(slot: SlotInfo, delayMs: number): void;
    /** Single read for viewport; reuse in one processVisibilityChanges run. */
    protected getViewportConstants(): {
        vh: number;
        margin: number;
    };
    /**
     * One pass: clamp visibility from rect, collect visible-inactive slots with distance from center.
     * Returns slots sorted by distance (closest first) so we only call getBoundingClientRect once per slot.
     */
    protected getVisibleInactiveSlotsSorted(now: number, vh: number, margin: number): SlotInfo[];
    /** Show placeholder on every visible non-active slot (no array alloc). */
    protected showPlaceholdersForVisibleWaiting(): void;
    /** Freeze up to `count` maps to free WebGL slots; short delay between each. */
    protected makeRoomFor(count: number): Promise<void>;
    /**
     * IntersectionObserver uses a large rootMargin; clamp slots outside the strict activation band
     * so pool eviction can freeze maps that scrolled off-screen but remain IO-"visible".
     */
    protected clampAllSlotVisibility(vh: number, margin: number): void;
    /**
     * Suppress map activation for a period (e.g. during programmatic scroll to a selected item).
     * Call before triggering smooth scroll so cards that pass through the viewport don't activate maps.
     */
    suppressActivation(durationMs: number): void;
}
export {};
