/** Canonical map SDK name + legacy alias for layer-backed markers. */
export const GK_MARKER_TAG = 'gk-marker';
/** @deprecated Use {@link GK_MARKER_TAG} — kept for backward-compatible markup. */
export const GK_POINT_TAG = 'gk-point';
export const GK_MARKER_TAGS = [GK_MARKER_TAG, GK_POINT_TAG] as const;

function legacyMarkerAliasClass(ctor: CustomElementConstructor): CustomElementConstructor {
  return class extends ctor {};
}

export function registerMarkerCustomElements(ctor: CustomElementConstructor): void {
  const existing =
    customElements.get(GK_MARKER_TAG) ?? customElements.get(GK_POINT_TAG) ?? undefined;
  const resolved = existing ?? ctor;

  if (!customElements.get(GK_MARKER_TAG)) {
    customElements.define(GK_MARKER_TAG, resolved);
  }
  if (!customElements.get(GK_POINT_TAG)) {
    const canonical = customElements.get(GK_MARKER_TAG);
    const pointCtor =
      canonical && canonical === resolved ? legacyMarkerAliasClass(resolved) : resolved;
    customElements.define(GK_POINT_TAG, pointCtor);
  }
}

export function getRegisteredMarkerElementClass(): CustomElementConstructor | undefined {
  return (
    customElements.get(GK_MARKER_TAG) ?? customElements.get(GK_POINT_TAG) ?? undefined
  );
}