/**
 * Navigation Control Component
 *
 * Provides zoom and compass controls for map navigation
 *
 * Usage:
 * <gk-control-navigation position="top-right" show-compass="true" show-zoom="true"></gk-control-navigation>
 */
import { BaseControl } from '../base-control';
export declare class NavigationControlElement extends BaseControl {
    static observedAttributes: string[];
    protected getDefaultPosition(): string;
    protected createControl(): Promise<any>;
    protected handleAttributeChange(name: string, oldValue: string | null, newValue: string | null): void;
}
