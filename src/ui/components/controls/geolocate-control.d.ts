/**
 * Geolocate Control Component
 *
 * Provides user location tracking and display
 *
 * Usage:
 * <gk-control-geolocate position="top-left" track-user-location="false"></gk-control-geolocate>
 */
import { BaseControl } from '../base-control';
export declare class GeolocateControlElement extends BaseControl {
    static observedAttributes: string[];
    protected getDefaultPosition(): string;
    protected createControl(): Promise<any>;
    protected setupEventForwarding(): void;
    protected handleAttributeChange(name: string, oldValue: string | null, newValue: string | null): void;
}
