/**
 * User-facing map failure copy (plain language) plus tech detail for logs.
 */
export type MapUnavailableKind = 'missing-provider' | 'style-timeout' | 'webgl' | 'generic';
export declare function classifyMapInitFailure(message: string): Exclude<MapUnavailableKind, 'style-timeout'>;
/** Placeholder text shown to end users — no vendor / WebGL / env jargon. */
export declare function mapUnavailableMessage(kind: MapUnavailableKind): string;
/** Developer-facing detail for console / debug logs. */
export declare function mapUnavailableLogDetail(kind: MapUnavailableKind, detail?: string): string;
