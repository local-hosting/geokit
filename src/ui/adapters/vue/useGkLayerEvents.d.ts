import { type Ref } from 'vue';
export type GkLayerEventHandlers = Record<string, (event: Event) => void>;
/**
 * Bind events on a descendant gk-layer (or other element) inside a root ref.
 * Rebinds when root or selector changes.
 */
export declare function useGkLayerEvents(root: Ref<HTMLElement | null>, selector: string, handlers: GkLayerEventHandlers): void;
