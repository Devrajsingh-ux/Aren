import type { ArenConfig } from "../config/config.js";
export declare function resolveAgentTimeoutSeconds(cfg?: ArenConfig): number;
export declare function resolveAgentTimeoutMs(opts: {
    cfg?: ArenConfig;
    overrideMs?: number | null;
    overrideSeconds?: number | null;
    minMs?: number;
}): number;
