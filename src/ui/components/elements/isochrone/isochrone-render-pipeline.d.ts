export type PrepareIsochroneDisplayDataInput = {
    result: GeoJSON.FeatureCollection;
    render: 'polygon' | 'h3';
    h3Resolution: number;
    color: string;
    opacity: number;
};
/** Map-ready geometry: smooth polygon or H3 cells only (no deferred polygon flash). */
export declare function prepareIsochroneDisplayData(input: PrepareIsochroneDisplayDataInput): Promise<GeoJSON.FeatureCollection>;
