import type { MapAttributeToggleControl } from './create-map-attribute-toggle-control';
export type StackedMapAttributeToggleSpec = {
    /** Stable id for host `change` events. */
    id: string;
    label: string;
    attributes: readonly [string, ...string[]];
    offClass: string;
    onClass: string;
};
export declare function createStackedMapAttributeTogglesControl(options: {
    getMapElement: () => HTMLElement | null;
    toggles: readonly StackedMapAttributeToggleSpec[];
    onChange?: (id: string, enabled: boolean) => void;
}): MapAttributeToggleControl;
