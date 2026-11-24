import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const uiRoot = join(dirname(fileURLToPath(import.meta.url)), '../../..');

describe('theme ions', () => {
  it('theme.css imports ion primitives and maps control shadow through them', () => {
    const themeCss = readFileSync(join(uiRoot, 'tokens/theme.css'), 'utf8');
    const ionsCss = readFileSync(join(uiRoot, 'tokens/ions/shadow-levels.css'), 'utf8');

    expect(themeCss).toContain('ui/ions/index.css');
    expect(themeCss).toContain('var(--gk-ion-shadow-ambient-sm)');
    expect(ionsCss).toContain('--gk-ion-shadow-ambient-sm');
  });
});