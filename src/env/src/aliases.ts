import { WAYSTONE_ENV_ALIAS_GROUPS } from './types/env';
import type { WaystoneEnv } from './types/env';
import { firstEnv } from './primitives';

export function applyWaystoneEnvAliases(env: WaystoneEnv): WaystoneEnv {
  const result = { ...env };

  for (const group of WAYSTONE_ENV_ALIAS_GROUPS) {
    const value = firstEnv(result, group.sources);
    if (!value) continue;
    for (const target of group.targets) {
      if (!result[target]?.trim()) {
        result[target] = value;
      }
    }
  }

  return result;
}
