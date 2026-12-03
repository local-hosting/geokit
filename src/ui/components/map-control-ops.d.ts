/**
 * MapLibre / Mapbox control APIs require `this` = the map instance.
 * Always invoke via `.call(map, …)` — never extract and call unbound.
 */
export type MapWithControls = {
    removeControl?: (control: unknown) => void;
    addControl?: (control: unknown, position: string) => void;
};
export declare function mapSupportsAddControl(map: MapWithControls): boolean;
export declare function removeControlFromMap(map: MapWithControls, control: unknown): void;
export declare function addControlToMapInstance(map: MapWithControls, control: unknown, position: string): void;
