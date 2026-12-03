export type MapSelectionKind = 'place' | 'resource' | 'custom';

export type MapSelectionState = {
  hoveredId: string | null;
  selectedId: string | null;
};

export type MapSelectionChange =
  | { type: 'hover'; id: string | null }
  | { type: 'select'; id: string | null; kind?: MapSelectionKind }
  | { type: 'clear' };

export function createMapSelectionState(
  initial: Partial<MapSelectionState> = {},
): MapSelectionState {
  return {
    hoveredId: initial.hoveredId ?? null,
    selectedId: initial.selectedId ?? null,
  };
}

export function applyMapSelectionChange(
  state: MapSelectionState,
  change: MapSelectionChange,
): MapSelectionState {
  switch (change.type) {
    case 'hover':
      return { ...state, hoveredId: change.id };
    case 'select':
      return { ...state, selectedId: change.id };
    case 'clear':
      return { hoveredId: null, selectedId: null };
  }
}

export function activeMapSelectionId(state: MapSelectionState): string | null {
  return state.hoveredId ?? state.selectedId;
}

export function hoverEndsMapSelection(state: MapSelectionState): MapSelectionState {
  return { ...state, hoveredId: null };
}
