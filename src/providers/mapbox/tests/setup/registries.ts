import { beforeEach, vi } from 'vitest';
import { _resetRegistries as resetAPIRegistries } from '@local-hosting/waystone/service/registry';
import { _resetGeokitPlugins } from '@local-hosting/waystone/service/plugin';
import { resetCapabilityRouterReady } from '@local-hosting/waystone/service';

/** Reset API provider registry only (API package tests). */
export function useCleanAPIRegistry(): void {
  beforeEach(() => {
    vi.clearAllMocks();
    resetAPIRegistries();
    _resetGeokitPlugins();
    resetCapabilityRouterReady();
  });
}

export { resetAPIRegistries };
