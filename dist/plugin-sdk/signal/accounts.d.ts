import type { ArenConfig } from "../config/config.js";
import type { SignalAccountConfig } from "../config/types.js";
export type ResolvedSignalAccount = {
    accountId: string;
    enabled: boolean;
    name?: string;
    baseUrl: string;
    configured: boolean;
    config: SignalAccountConfig;
};
export declare const listSignalAccountIds: (cfg: ArenConfig) => string[];
export declare const resolveDefaultSignalAccountId: (cfg: ArenConfig) => string;
export declare function resolveSignalAccount(params: {
    cfg: ArenConfig;
    accountId?: string | null;
}): ResolvedSignalAccount;
export declare function listEnabledSignalAccounts(cfg: ArenConfig): ResolvedSignalAccount[];
