import type { ArenConfig } from "../config/config.js";
import type { DiscordAccountConfig, DiscordActionConfig } from "../config/types.js";
export type ResolvedDiscordAccount = {
    accountId: string;
    enabled: boolean;
    name?: string;
    token: string;
    tokenSource: "env" | "config" | "none";
    config: DiscordAccountConfig;
};
export declare const listDiscordAccountIds: (cfg: ArenConfig) => string[];
export declare const resolveDefaultDiscordAccountId: (cfg: ArenConfig) => string;
export declare function resolveDiscordAccountConfig(cfg: ArenConfig, accountId: string): DiscordAccountConfig | undefined;
export declare function mergeDiscordAccountConfig(cfg: ArenConfig, accountId: string): DiscordAccountConfig;
export declare function createDiscordActionGate(params: {
    cfg: ArenConfig;
    accountId?: string | null;
}): (key: keyof DiscordActionConfig, defaultValue?: boolean) => boolean;
export declare function resolveDiscordAccount(params: {
    cfg: ArenConfig;
    accountId?: string | null;
}): ResolvedDiscordAccount;
export declare function resolveDiscordMaxLinesPerMessage(params: {
    cfg: ArenConfig;
    discordConfig?: DiscordAccountConfig | null;
    accountId?: string | null;
}): number | undefined;
export declare function listEnabledDiscordAccounts(cfg: ArenConfig): ResolvedDiscordAccount[];
