/**
 * MapTiler UI Provider
 *
 * Implements BaseUIProvider for MapTiler SDK
 * Handles map rendering, controls, markers, and popups.
 * Supports loading the SDK from a script URL (e.g. external script URL) via config.sdkScriptUrl;
 * the script must set window.maptilersdk.
 */
import { BaseUIProvider } from './types';
import type { UIProviderConfig, MapOptions, ControlOptions, MarkerOptions, PopupOptions } from './types';
export declare class MapTilerUIProvider extends BaseUIProvider {
    protected sdk: any;
    private sdkLoadPromise;
    protected config: UIProviderConfig | null;
    getName(): string;
    /** True when SDK module is loaded (instance or window.maptilersdk). */
    isInitialized(): boolean;
    getCssUrl(): string | null;
    initialize(config: UIProviderConfig): Promise<void>;
    /**
     * Create a Map instance. Options follow MapTiler SDK MapOptions:
     * https://docs.maptiler.com/sdk-js/api/map/
     * - center as [lng, lat] (GeoJSON order)
     * - style as URL or style name (SDK resolves names when apiKey is set)
     * - apiKey in options is equivalent to config.apiKey
     */
    createMap(container: HTMLElement, options: MapOptions): Promise<any>;
    createControl(type: string, options: ControlOptions): any;
    createMarker(options: MarkerOptions): any;
    createPopup(options: PopupOptions): any;
    getSDK(): any;
    getHelpers(): any;
    getStyleForTheme(styleName: string): string | null;
    /**
     * Same style as getStyleForTheme, but when a transformRequest is configured (dev proxy),
     * return an inlined StyleSpec so setStyle does not leave workers fetching api.maptiler.com.
     */
    resolveStyleForTheme(styleName: string): Promise<string | Record<string, unknown> | null>;
}
