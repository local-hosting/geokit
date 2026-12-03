import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  test: {
    name: '@local-hosting/waystone/env',
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
  resolve: {
    alias: {
      '@local-hosting/waystone/env': path.join(root, 'src/index.ts'),
      '@local-hosting/waystone/env/service-keys': path.join(root, 'src/service-keys.ts'),
      '@local-hosting/waystone/env/map-credentials': path.join(root, 'src/map-credentials.ts'),
      '@local-hosting/waystone/env/primitives': path.join(root, 'src/primitives.ts'),
    },
  },
});
