import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import { loadWaystoneVitestAliases, pluginVitestAliases, vitestAliasEntries } from './vitest.aliases.ts';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const coreRoot = path.join(repoRoot, 'src/core');
const h3Root = path.join(repoRoot, 'src/h3');

const aliases = {
  ...loadWaystoneVitestAliases(),
  ...pluginVitestAliases(repoRoot),
  '@local-hosting/waystone/core/containment': path.join(coreRoot, 'utils/containment/index.ts'),
  '@local-hosting/waystone/core/h3': path.join(h3Root, 'src/index.ts'),
  '@local-hosting/waystone/core': path.join(coreRoot, 'index.ts'),
  '@local-hosting/waystone/h3/cell-to-region-index': path.join(h3Root, 'src/cell/cell-to-region-index.ts'),
  '@local-hosting/waystone/h3/lite': path.join(h3Root, 'src/lite.ts'),
  '@local-hosting/waystone/h3': path.join(h3Root, 'src/index.ts'),
};

export default defineConfig({
  test: {
    root: process.cwd(),
    include: ['src/crosswalk/tests/**/*.test.ts'],
    environment: 'node',
  },
  resolve: {
    alias: vitestAliasEntries(aliases),
  },
});
