/// <reference path="./import-meta.d.ts" />

import type { WaystoneEnv } from './types/env';

export function envTrim(env: WaystoneEnv, key: string): string | undefined {
  const value = env[key]?.trim();
  return value || undefined;
}

export function firstEnv(env: WaystoneEnv, keys: readonly string[]): string | undefined {
  for (const key of keys) {
    const value = envTrim(env, key);
    if (value) return value;
  }
  return undefined;
}

export function stripTrailingSlash(url: string): string {
  return url.replace(/\/$/, '');
}

export function readViteEnv(): WaystoneEnv {
  if (typeof import.meta === 'undefined' || !(import.meta as ImportMeta & { env?: WaystoneEnv }).env) {
    return {};
  }
  return (import.meta as ImportMeta & { env?: WaystoneEnv }).env as WaystoneEnv;
}

export function readProcessEnv(): WaystoneEnv {
  if (typeof process !== 'undefined' && process.env) {
    return process.env;
  }
  return {};
}

/** Node process.env when available, otherwise Vite (import.meta as ImportMeta & { env?: WaystoneEnv }).env. */
export function readRuntimeEnv(): WaystoneEnv {
  const fromProcess = readProcessEnv();
  if (Object.keys(fromProcess).length > 0) {
    return fromProcess;
  }
  return readViteEnv();
}

export function writeEnvKeys(env: WaystoneEnv, keys: readonly string[], value: string): void {
  for (const key of keys) {
    env[key] = value;
  }
}
