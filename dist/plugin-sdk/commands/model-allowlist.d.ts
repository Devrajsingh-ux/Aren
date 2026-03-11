import type { ArenConfig } from "../config/config.js";
export declare function ensureModelAllowlistEntry(params: {
    cfg: ArenConfig;
    modelRef: string;
    defaultProvider?: string;
}): ArenConfig;
