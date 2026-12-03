/**
 * Fullscreen Control Component
 *
 * Provides a button to toggle fullscreen mode
 *
 * Usage:
 * <gk-control-fullscreen position="top-right"></gk-control-fullscreen>
 */
import { BaseControl } from '../base-control';
export declare class FullscreenControlElement extends BaseControl {
    static observedAttributes: string[];
    protected getDefaultPosition(): string;
    protected createControl(): Promise<any>;
    protected handleAttributeChange(name: string, oldValue: string | null, newValue: string | null): void;
}
