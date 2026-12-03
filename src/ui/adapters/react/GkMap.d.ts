import { type HTMLAttributes, type ReactNode } from 'react';
import type { GkMapElement } from '../shared/types';
export type GkMapProps = HTMLAttributes<HTMLElement> & {
    children?: ReactNode;
};
/** Thin React wrapper around the gk-map custom element. */
export declare const GkMap: import("react").ForwardRefExoticComponent<HTMLAttributes<HTMLElement> & {
    children?: ReactNode;
} & import("react").RefAttributes<GkMapElement>>;
