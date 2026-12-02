/** Fail when CJS library builds would warn on import.meta (empty-import-meta). */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const configSource = readFileSync(join(root, 'config/tsup.library.config.js'), 'utf8');
if (!configSource.includes("'import.meta': '{\"env\":{}}'")) {
  console.error('cjs-import-meta-stub.smoke: CJS tsup config missing import.meta define stub');
  process.exit(1);
}

const cjsPath = join(root, 'src/env/dist/cjs/primitives.cjs');
if (existsSync(cjsPath)) {
  const cjs = readFileSync(cjsPath, 'utf8');
  if (cjs.includes('import.meta')) {
    console.error('cjs-import-meta-stub.smoke: CJS primitives still contain import.meta');
    process.exit(1);
  }
}

console.log('cjs-import-meta-stub.smoke: ok');
