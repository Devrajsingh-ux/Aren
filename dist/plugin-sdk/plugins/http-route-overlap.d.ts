import type { ArenPluginHttpRouteMatch } from "./types.js";
type PluginHttpRouteLike = {
    path: string;
    match: ArenPluginHttpRouteMatch;
};
export declare function doPluginHttpRoutesOverlap(a: Pick<PluginHttpRouteLike, "path" | "match">, b: Pick<PluginHttpRouteLike, "path" | "match">): boolean;
export declare function findOverlappingPluginHttpRoute<T extends {
    path: string;
    match: ArenPluginHttpRouteMatch;
}>(routes: readonly T[], candidate: PluginHttpRouteLike): T | undefined;
export {};
