export declare function normalizeStringList(input: unknown): string[];
export declare function getFrontmatterString(frontmatter: Record<string, unknown>, key: string): string | undefined;
export declare function parseFrontmatterBool(value: string | undefined, fallback: boolean): boolean;
export declare function resolveArenManifestBlock(params: {
    frontmatter: Record<string, unknown>;
    key?: string;
}): Record<string, unknown> | undefined;
export type ArenManifestRequires = {
    bins: string[];
    anyBins: string[];
    env: string[];
    config: string[];
};
export declare function resolveArenManifestRequires(metadataObj: Record<string, unknown>): ArenManifestRequires | undefined;
export declare function resolveArenManifestInstall<T>(metadataObj: Record<string, unknown>, parseInstallSpec: (input: unknown) => T | undefined): T[];
export declare function resolveArenManifestOs(metadataObj: Record<string, unknown>): string[];
export type ParsedArenManifestInstallBase = {
    raw: Record<string, unknown>;
    kind: string;
    id?: string;
    label?: string;
    bins?: string[];
};
export declare function parseArenManifestInstallBase(input: unknown, allowedKinds: readonly string[]): ParsedArenManifestInstallBase | undefined;
export declare function applyArenManifestInstallCommonFields<T extends {
    id?: string;
    label?: string;
    bins?: string[];
}>(spec: T, parsed: Pick<ParsedArenManifestInstallBase, "id" | "label" | "bins">): T;
