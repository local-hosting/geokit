export declare function isMaptilerSdkBannerMessage(args: unknown[]): boolean;
export declare function isHarmlessWebglContextLostMessage(args: unknown[]): boolean;
/** Scoped console filter during MapTiler SDK load / map teardown — restores natives so other loggers keep correct attribution. */
export declare function withSuppressedMaptilerConsole<T>(run: () => T | Promise<T>, options?: {
    suppressApiKeyWarning?: boolean;
}): Promise<T>;
