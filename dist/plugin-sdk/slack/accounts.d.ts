import type { ArenConfig } from "../config/config.js";
import type { SlackAccountConfig } from "../config/types.js";
import type { SlackAccountSurfaceFields } from "./account-surface-fields.js";
export type SlackTokenSource = "env" | "config" | "none";
export type ResolvedSlackAccount = {
    accountId: string;
    enabled: boolean;
    name?: string;
    botToken?: string;
    appToken?: string;
    userToken?: string;
    botTokenSource: SlackTokenSource;
    appTokenSource: SlackTokenSource;
    userTokenSource: SlackTokenSource;
    config: SlackAccountConfig;
} & SlackAccountSurfaceFields;
export declare const listSlackAccountIds: (cfg: ArenConfig) => string[];
export declare const resolveDefaultSlackAccountId: (cfg: ArenConfig) => string;
export declare function mergeSlackAccountConfig(cfg: ArenConfig, accountId: string): SlackAccountConfig;
export declare function resolveSlackAccount(params: {
    cfg: ArenConfig;
    accountId?: string | null;
}): ResolvedSlackAccount;
export declare function listEnabledSlackAccounts(cfg: ArenConfig): ResolvedSlackAccount[];
export declare function resolveSlackReplyToMode(account: ResolvedSlackAccount, chatType?: string | null): "off" | "first" | "all";
