import type { ArenConfig } from "../../config/config.js";
export declare function createAccountListHelpers(channelKey: string, options?: {
    normalizeAccountId?: (id: string) => string;
}): {
    listConfiguredAccountIds: (cfg: ArenConfig) => string[];
    listAccountIds: (cfg: ArenConfig) => string[];
    resolveDefaultAccountId: (cfg: ArenConfig) => string;
};
