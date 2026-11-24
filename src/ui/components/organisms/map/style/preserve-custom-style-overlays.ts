/**
 * Carry app-owned sources/layers across a basemap `setStyle` so theme swaps
 * do not drop venues, selection badges, hover clones, etc.
 */

export type StyleOverlaySpec = {
  sources?: Record<string, unknown>
  layers?: Array<{ id: string; source?: string; [key: string]: unknown }>
  [key: string]: unknown
}

/** `gk-h3` scope previews — not durable app overlays across `setStyle`. */
export function isEphemeralGkH3StyleOverlayId(id: string): boolean {
  return /^h3-cell(?:-|$)/.test(id)
}

/**
 * Merge previous custom overlays into the next basemap style.
 * Anything whose id is not already in `nextStyle` is treated as app-owned.
 */
export function preserveCustomStyleOverlays(
  previousStyle: StyleOverlaySpec | null | undefined,
  nextStyle: StyleOverlaySpec,
): StyleOverlaySpec {
  if (!previousStyle) return nextStyle

  const nextSources = { ...(nextStyle.sources ?? {}) }
  const nextSourceIds = new Set(Object.keys(nextSources))
  for (const [id, source] of Object.entries(previousStyle.sources ?? {})) {
    if (isEphemeralGkH3StyleOverlayId(id)) continue
    if (!nextSourceIds.has(id)) nextSources[id] = source
  }

  const nextLayers = [...(nextStyle.layers ?? [])]
  const nextLayerIds = new Set(nextLayers.map((layer) => layer.id))
  for (const layer of previousStyle.layers ?? []) {
    if (isEphemeralGkH3StyleOverlayId(layer.id)) continue
    const source = typeof layer.source === 'string' ? layer.source : ''
    if (source && isEphemeralGkH3StyleOverlayId(source)) continue
    if (!nextLayerIds.has(layer.id)) nextLayers.push(layer)
  }

  return {
    ...nextStyle,
    sources: nextSources,
    layers: nextLayers,
  }
}

/** Options bag for MapLibre / MapTiler `setStyle` theme swaps. */
export function mapStyleSwapOptions(): {
  diff: false
  transformStyle: (
    previous: StyleOverlaySpec | undefined,
    next: StyleOverlaySpec,
  ) => StyleOverlaySpec
} {
  return {
    // MapTiler's bundled GL still throws Unimplemented: setSprite on incremental diffs
    // when light/dark basemaps differ only by sprite/glyphs; full swap is the fallback anyway.
    diff: false,
    transformStyle: (previous, next) => preserveCustomStyleOverlays(previous, next),
  }
}

/**
 * MapTiler's `setStyle` often ignores `transformStyle`. When the next style is already
 * an object, merge overlays from `previous` up front so venues never flash away.
 * URL/string styles still rely on `transformStyle` + remount safety nets.
 */
export function styleWithPreservedOverlays(
  previousStyle: StyleOverlaySpec | null | undefined,
  nextStyle: string | StyleOverlaySpec
): string | StyleOverlaySpec {
  if (typeof nextStyle === 'string') return nextStyle
  return preserveCustomStyleOverlays(previousStyle, nextStyle)
}

type MapWithSetStyle = {
  getStyle?: () => StyleOverlaySpec | null | undefined
  setStyle: (style: unknown, options?: unknown) => void
  __gkPreserveOverlays?: boolean
}

/** Wrap `map.setStyle` once so object theme swaps keep app-owned overlays mounted. */
export function patchMapLibreSetStyleToPreserveOverlays(
  map: MapWithSetStyle | null | undefined,
): void {
  if (!map?.setStyle || map.__gkPreserveOverlays) return
  const original = map.setStyle.bind(map)
  map.setStyle = (style: unknown, options?: unknown) => {
    const previous = typeof map.getStyle === 'function' ? map.getStyle() : null
    const merged =
      typeof style === 'string' || (style && typeof style === 'object')
        ? styleWithPreservedOverlays(previous, style as string | StyleOverlaySpec)
        : style
    return original(merged, options)
  }
  map.__gkPreserveOverlays = true
}

/** True when an app overlay source+layer survived a basemap style swap. */
export function mapHasOverlay(
  map:
    | {
        getSource?: (id: string) => unknown
        getLayer?: (id: string) => unknown
      }
    | null
    | undefined,
  sourceId: string | null | undefined,
  layerId: string | null | undefined,
): boolean {
  if (!map || !sourceId || !layerId) return false
  return Boolean(map.getSource?.(sourceId) && map.getLayer?.(layerId))
}
