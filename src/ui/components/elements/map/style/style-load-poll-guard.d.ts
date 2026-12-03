/** Stop the style-load poll when the map instance was torn down or frozen mid-init. */
export declare function shouldSilenceStyleLoadPoll(options: {
    hasMap: boolean;
    isFrozen: boolean;
}): boolean;
