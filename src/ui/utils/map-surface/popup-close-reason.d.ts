export type PopupCloseReason = 'user' | 'freeze' | 'unload' | 'clear-popups' | 'restore-other-map' | 'dma-pill' | 'new-selection' | 'programmatic';
export declare function setPopupCloseReason(popup: unknown, reason: PopupCloseReason): void;
export declare function takePopupCloseReason(popup: unknown): PopupCloseReason | undefined;
export declare function peekPopupCloseReason(popup: unknown): PopupCloseReason | undefined;
