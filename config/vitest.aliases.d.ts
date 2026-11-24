export declare function pluginVitestAliases(repoRoot: string): Record<string, string>;
export declare function serviceVitestAliases(repoRoot: string): Record<string, string>;
export declare function coreVitestAliases(repoRoot: string): Record<string, string>;
export declare function loadGeokitVitestAliases(repoRoot?: string): Record<string, string>;
export declare function vitestAliasEntries(aliases: Record<string, string>): {
    find: string;
    replacement: string;
}[];
