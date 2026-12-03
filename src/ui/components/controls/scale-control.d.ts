/**
 * Scale Control Component
 *
 * Displays a distance scale on the map
 *
 * Usage:
 * <gk-control-scale position="bottom-left" unit="metric"></gk-control-scale>
 */
import { BaseControl } from '../base-control';
export declare class ScaleControlElement extends BaseControl {
    static observedAttributes: string[];
    protected getDefaultPosition(): string;
    protected createControl(): Promise<any>;
    protected handleAttributeChange(name: string, oldValue: string | null, newValue: string | null): void;
}
