/**
 * Saved scope control — toggles host-rendered pack H3 hex overlays via `saved-scope-enabled`.
 *
 * Usage:
 * <gk-control-saved-scope position="bottom-left"></gk-control-saved-scope>
 *
 * Dispatches bubbling `change` with `detail: { enabled: boolean }` after toggle.
 */
import { BaseControl } from '../base-control';
import { createSavedScopeToggleControl } from './create-saved-scope-toggle-control';
export declare class SavedScopeControlElement extends BaseControl {
    static observedAttributes: string[];
    protected getDefaultPosition(): string;
    protected createControl(): Promise<ReturnType<typeof createSavedScopeToggleControl>>;
}
