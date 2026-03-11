export type ArenVersion = {
    major: number;
    minor: number;
    patch: number;
    revision: number;
};
export declare function parseArenVersion(raw: string | null | undefined): ArenVersion | null;
export declare function compareArenVersions(a: string | null | undefined, b: string | null | undefined): number | null;
