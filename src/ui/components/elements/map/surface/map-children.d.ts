/**
 * Map child element filter helpers (Single Responsibility: filter points/polygons/isochrones by criteria)
 */
import type { PointElement } from '../../point/point';
import type { PolygonElement } from '../../polygon';
import type { IsochroneElement } from '../../isochrone/isochrone';
export declare function filterPoints(elements: HTMLElement[], filter?: {
    visible?: boolean;
    id?: string;
}): PointElement[];
export declare function filterPolygons(elements: HTMLElement[], filter?: {
    visible?: boolean;
    dataAttribute?: {
        key: string;
        value: string;
    };
}): PolygonElement[];
export declare function filterIsochrones(elements: HTMLElement[], filter?: {
    visible?: boolean;
    selection?: boolean;
    dataAttribute?: {
        key: string;
        value: string;
    };
}): IsochroneElement[];
