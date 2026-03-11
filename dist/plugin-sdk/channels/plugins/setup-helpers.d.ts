import type { ArenConfig } from "../../config/config.js";
export declare function applyAccountNameToChannelSection(params: {
    cfg: ArenConfig;
    channelKey: string;
    accountId: string;
    name?: string;
    alwaysUseAccounts?: boolean;
}): ArenConfig;
export declare function migrateBaseNameToDefaultAccount(params: {
    cfg: ArenConfig;
    channelKey: string;
    alwaysUseAccounts?: boolean;
}): ArenConfig;
export declare function applySetupAccountConfigPatch(params: {
    cfg: ArenConfig;
    channelKey: string;
    accountId: string;
    patch: Record<string, unknown>;
}): ArenConfig;
export declare function shouldMoveSingleAccountChannelKey(params: {
    channelKey: string;
    key: string;
}): boolean;
export declare function moveSingleAccountChannelSectionToDefaultAccount(params: {
    cfg: ArenConfig;
    channelKey: string;
}): ArenConfig;
