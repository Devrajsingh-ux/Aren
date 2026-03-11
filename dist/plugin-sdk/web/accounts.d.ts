import type { ArenConfig } from "../config/config.js";
import type { DmPolicy, GroupPolicy, WhatsAppAccountConfig } from "../config/types.js";
export type ResolvedWhatsAppAccount = {
    accountId: string;
    name?: string;
    enabled: boolean;
    sendReadReceipts: boolean;
    messagePrefix?: string;
    authDir: string;
    isLegacyAuthDir: boolean;
    selfChatMode?: boolean;
    allowFrom?: string[];
    groupAllowFrom?: string[];
    groupPolicy?: GroupPolicy;
    dmPolicy?: DmPolicy;
    textChunkLimit?: number;
    chunkMode?: "length" | "newline";
    mediaMaxMb?: number;
    blockStreaming?: boolean;
    ackReaction?: WhatsAppAccountConfig["ackReaction"];
    groups?: WhatsAppAccountConfig["groups"];
    debounceMs?: number;
};
export declare const DEFAULT_WHATSAPP_MEDIA_MAX_MB = 50;
export declare const listWhatsAppAccountIds: (cfg: ArenConfig) => string[];
export declare const resolveDefaultWhatsAppAccountId: (cfg: ArenConfig) => string;
export declare function listWhatsAppAuthDirs(cfg: ArenConfig): string[];
export declare function hasAnyWhatsAppAuth(cfg: ArenConfig): boolean;
export declare function resolveWhatsAppAuthDir(params: {
    cfg: ArenConfig;
    accountId: string;
}): {
    authDir: string;
    isLegacy: boolean;
};
export declare function resolveWhatsAppAccount(params: {
    cfg: ArenConfig;
    accountId?: string | null;
}): ResolvedWhatsAppAccount;
export declare function resolveWhatsAppMediaMaxBytes(account: Pick<ResolvedWhatsAppAccount, "mediaMaxMb">): number;
export declare function listEnabledWhatsAppAccounts(cfg: ArenConfig): ResolvedWhatsAppAccount[];
