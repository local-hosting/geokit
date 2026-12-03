/**
 * UI provider registry (map backends)
 *
 * MapTiler SDK, Mapbox GL JS, etc. — rendering only.
 * HTTP geocoding/isochrones use @local-hosting/waystone/service/registry (API providers), not this registry.
 */
import type { BaseUIProvider, UIProviderConfig } from './types';
/**
 * Configure global settings for providers
 * This allows setting API keys/tokens once instead of on each map element
 *
 * @example
 * ```typescript
 * import { configure } from '@local-hosting/waystone/ui';
 *
 * configure({
 *   maptiler: { apiKey: 'YOUR_API_KEY' },
 *   mapbox: { accessToken: 'YOUR_ACCESS_TOKEN' },
 *   protomaps: { apiKey: 'YOUR_API_KEY' }
 * });
 * ```
 */
export declare function configure(config: Record<string, UIProviderConfig>): void;
/**
 * Get global configuration for a provider
 * @param name - Provider name
 * @returns Provider configuration or undefined
 */
export declare function getProviderConfig(name: string): UIProviderConfig | undefined;
/**
 * Register a UI provider (for map rendering)
 * @param name - Provider name (e.g., 'maptiler', 'mapbox')
 * @param provider - Provider instance
 */
export declare function registerUIProvider(name: string, provider: BaseUIProvider): void;
/**
 * Set the default UI provider (for backward compatibility)
 * @param name - Provider name
 * @param config - Provider configuration
 * @returns Initialized provider
 * @throws Error if provider not found or initialization fails
 */
export declare function setUIProvider(name: string, config?: UIProviderConfig): Promise<BaseUIProvider>;
/**
 * Get a specific provider by name and optionally initialize it
 * @param name - Provider name
 * @param config - Optional provider configuration (overrides global config)
 * @returns Provider instance
 * @throws Error if provider not found
 */
export declare function getProviderByName(name: string, config?: UIProviderConfig): Promise<BaseUIProvider>;
/**
 * Get the default UI provider (for backward compatibility)
 * @returns Default UI provider
 * @throws Error if no default provider is set
 */
export declare function getUIProvider(): BaseUIProvider;
/**
 * Get a UI provider by name without initializing
 * @param name - Provider name
 * @returns Provider instance or null if not found
 */
export declare function getUIProviderByName(name: string): BaseUIProvider | null;
/**
 * Get all registered UI provider names
 * @returns Array of provider names
 */
export declare function getRegisteredUIProviders(): string[];
/**
 * Clear all UI providers (useful for testing)
 */
export declare function clearUIProviders(): void;
export declare function _resetRegistries(): void;
