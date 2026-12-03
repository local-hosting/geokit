/**
 * Protomaps UI provider.
 *
 * MapLibre GL JS with either the hosted basemap API
 * (https://api.protomaps.com/styles/v5/{flavor}/{lang}.json?key=…)
 * or a PMTiles archive via the `pmtiles://` protocol.
 */
import { BaseUIProvider } from './types';
import type { ControlOptions, MapInstance, MapOptions, MarkerOptions, PopupOptions, UIProviderConfig } from './types';
export declare const PROTOMAPS_FLAVORS: readonly ["light", "dark", "white", "black", "grayscale", "contrast"];
export type ProtomapsFlavor = (typeof PROTOMAPS_FLAVORS)[number];
type BasemapsApi = {
    layers: (source: string, flavor: unknown, options: {
        lang: string;
    }) => unknown[];
    namedFlavor: (name: string) => unknown;
};
export declare function protomapsFlavorForStyle(styleName: string | undefined): ProtomapsFlavor;
export declare function protomapsLabelLanguage(lang: string | undefined): string;
export declare function buildProtomapsHostedStyleUrl(flavor: ProtomapsFlavor, lang: string, apiKey: string): string;
export declare function buildPmtilesStyle(basemaps: BasemapsApi, archiveUrl: string, flavor: ProtomapsFlavor, lang: string): Record<string, unknown>;
export declare class ProtomapsUIProvider extends BaseUIProvider {
    private sdkLoadPromise;
    private maplibre;
    getName(): string;
    getCssUrl(): string | null;
    private resolvedConfig;
    initialize(config: UIProviderConfig): Promise<void>;
    createMap(container: HTMLElement, options: MapOptions): Promise<MapInstance>;
    createControl(type: string, options: ControlOptions): unknown;
    createMarker(options: MarkerOptions): unknown;
    createPopup(options: PopupOptions): unknown;
    getSDK(): any;
    getStyleForTheme(styleName: string): string | Record<string, unknown> | null;
}
/** Test hook — protocol registration is process-wide. */
export declare function resetProtomapsProviderForTests(): void;
export {};
