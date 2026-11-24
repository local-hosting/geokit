/**
 * Side-effect entry: define gk-map, gk-point, and gk-h3 without the full UI barrel.
 *
 * Pair with `@local-hosting/geokit/ui/elements-lite` (configure, MapElement types, utilities).
 * Does not register gk-layer, isochrones, map-collection, or crosswalk-backed point layers.
 */

import '../../components/organisms/map/map';
import '../../components/atoms/point/point-visual';
import '../../components/atoms/h3';