import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import { loadGeokitVitestAliases, vitestAliasEntries } from '../../../config/vitest.aliases.ts';

const root = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(root, '../../..');

export default defineConfig({
  test: {
    name: '@local-hosting/geokit/h3',
    root,
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
  resolve: {
    alias: [
      ...vitestAliasEntries(loadGeokitVitestAliases(repoRoot)),
      {
        find: '@local-hosting/geokit/h3/cell-to-region-index',
        replacement: path.join(root, 'src/cell/cell-to-region-index.ts'),
      },
      { find: '@local-hosting/geokit/h3/lite', replacement: path.join(root, 'src/lite.ts') },
      { find: '@local-hosting/geokit/h3', replacement: path.join(root, 'src/index.ts') },
      { find: '@local-hosting/geokit/utils/h3', replacement: path.join(root, 'src/index.ts') },
    ],
  },
});
