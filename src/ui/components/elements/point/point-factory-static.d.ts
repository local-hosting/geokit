import type { PointSelectRuntime } from './point-select-runtime';
export interface PointOptions {
    lat: number;
    lng: number;
    color?: string;
    size?: number;
    opacity?: number;
    blur?: number;
    strokeColor?: string;
    strokeWidth?: number;
    strokeOpacity?: number;
    shadow?: boolean;
    shadowColor?: string;
    shadowBlur?: number;
    shadowOpacity?: number;
    glow?: boolean;
    glowColor?: string;
    glowOpacity?: number;
    glowBlur?: number;
    pointId?: string;
    pointName?: string;
}
export type PointCreateFromGeoJsonOptions = {
    color?: string;
    colorProperty?: string;
    size?: number;
    opacity?: number;
    blur?: number;
    shadow?: boolean;
    shadowColor?: string;
    shadowBlur?: number;
    shadowOpacity?: number;
    glow?: boolean;
    glowColor?: string;
    glowOpacity?: number;
    glowBlur?: number;
    strokeWidth?: number;
    strokeColor?: string;
    idProperty?: string;
    nameProperty?: string;
};
type PointElementCtor = typeof PointSelectRuntime & {
    create(options: PointOptions): HTMLElement;
    createFromGeoJSON(geojson: GeoJSON.FeatureCollection, options?: PointCreateFromGeoJsonOptions): HTMLElement[];
};
export declare function installPointFactoryStatics<T extends typeof PointSelectRuntime>(PointClass: T): PointElementCtor;
export {};
