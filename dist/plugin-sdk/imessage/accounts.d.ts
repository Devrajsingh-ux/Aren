import type { ArenConfig } from "../config/config.js";
import type { IMessageAccountConfig } from "../config/types.js";
export type ResolvedIMessageAccount = {
    accountId: string;
    enabled: boolean;
    name?: string;
    config: IMessageAccountConfig;
    configured: boolean;
};
export declare const listIMessageAccountIds: (cfg: ArenConfig) => string[];
export declare const resolveDefaultIMessageAccountId: (cfg: ArenConfig) => string;
export declare function resolveIMessageAccount(params: {
    cfg: ArenConfig;
    accountId?: string | null;
}): ResolvedIMessageAccount;
export declare function listEnabledIMessageAccounts(cfg: ArenConfig): ResolvedIMessageAccount[];
