import type { ArenConfig } from "./config.js";
export declare function resolveChannelCapabilities(params: {
    cfg?: Partial<ArenConfig>;
    channel?: string | null;
    accountId?: string | null;
}): string[] | undefined;
