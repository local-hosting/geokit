import { defineConfig } from 'vitest/config';
import path from 'path';
import {
  loadWaystoneVitestAliases,
  vitestAliasEntries,
} from '../../../config/vitest.aliases.js';

const uiRoot = path.resolve(__dirname, '..');
const geokitRoot = path.resolve(__dirname, '../../..');
const coreDist = path.join(geokitRoot, 'src/core/dist/esm');

const generated = vitestAliasEntries(loadWaystoneVitestAliases(geokitRoot));

export default defineConfig({
  server: {
    fs: {
      allow: [geokitRoot],
    },
  },
  resolve: {
    alias: [
      ...generated,
      // UI test-only: elements-lite resolves to core dist in this suite
      { find: './elements-lite.js', replacement: path.join(coreDist, 'index.js') },
    ],
  },
  test: {
    root: uiRoot,
    name: '@local-hosting/waystone/ui',
    globals: true,
    environment: 'happy-dom',
    setupFiles: ['../core/tests/setup/happy-dom-polyfills.ts'],
    hookTimeout: 60000,
    testTimeout: 30000,
    exclude: ['**/node_modules/**', '**/dist/**', '**/tests/unit/ui/browser/**'],
    pool: 'forks',
    env: {
      MAPTILER_KEY: process.env.MAPTILER_KEY || '',
      MAPBOX_TOKEN: process.env.MAPBOX_TOKEN || '',
    },
  },
});
