import type { ArenConfig } from "../config/config.js";
import type { CliBackendConfig } from "../config/types.js";
export type ResolvedCliBackend = {
    id: string;
    config: CliBackendConfig;
};
export declare function resolveCliBackendIds(cfg?: ArenConfig): Set<string>;
export declare function resolveCliBackendConfig(provider: string, cfg?: ArenConfig): ResolvedCliBackend | null;
