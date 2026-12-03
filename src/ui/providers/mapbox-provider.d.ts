/**
 * Mapbox UI Provider
 *
 * Implements BaseUIProvider for Mapbox GL JS
 * Handles map rendering, controls, markers, and popups
 */
import { type MapboxGlRuntime } from './mapbox-gl-runtime';
import { BaseUIProvider } from './types';
import type { UIProviderConfig, MapOptions, ControlOptions, MarkerOptions, PopupOptions } from './types';
export declare class MapboxUIProvider extends BaseUIProvider {
    protected sdk: MapboxGlRuntime | null;
    private sdkLoadPromise;
    protected config: UIProviderConfig | null;
    getName(): string;
    getCssUrl(): string | null;
    initialize(config: UIProviderConfig): Promise<void>;
    createMap(container: HTMLElement, options: MapOptions): Promise<any>;
    createControl(type: string, options: ControlOptions): any;
    createMarker(options: MarkerOptions): any;
    createPopup(options: PopupOptions): any;
    getSDK(): any;
    getHelpers(): any;
    /** Prefer theme-keyed `styleUrls`, then single `styleUrl`, from instance or registry config. */
    protected resolveConfiguredStyleUrl(styleName: string): string | null;
    getStyleForTheme(styleName: string): string | null;
}
