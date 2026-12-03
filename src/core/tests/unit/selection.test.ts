import { describe, expect, it } from 'vitest';
import {
  activeMapSelectionId,
  applyMapSelectionChange,
  createMapSelectionState,
  hoverEndsMapSelection,
} from '../../utils/selection';

describe('map selection state', () => {
  it('uses hover before selection and restores selection on hover end', () => {
    let state = createMapSelectionState({ selectedId: 'place-1' });
    state = applyMapSelectionChange(state, { type: 'hover', id: 'place-2' });
    expect(activeMapSelectionId(state)).toBe('place-2');
    state = hoverEndsMapSelection(state);
    expect(activeMapSelectionId(state)).toBe('place-1');
  });

  it('clears hover and selection together', () => {
    const state = applyMapSelectionChange(
      createMapSelectionState({ hoveredId: 'place-2', selectedId: 'place-1' }),
      { type: 'clear' },
    );
    expect(state).toEqual({ hoveredId: null, selectedId: null });
  });
});
