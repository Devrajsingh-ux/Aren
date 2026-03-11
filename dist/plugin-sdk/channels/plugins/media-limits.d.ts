import type { ArenConfig } from "../../config/config.js";
export declare function resolveChannelMediaMaxBytes(params: {
    cfg: ArenConfig;
    resolveChannelLimitMb: (params: {
        cfg: ArenConfig;
        accountId: string;
    }) => number | undefined;
    accountId?: string | null;
}): number | undefined;
