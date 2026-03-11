import type { ArenConfig } from "../config/config.js";
import { type ConfiguredAcpBindingSpec, type ResolvedConfiguredAcpBinding } from "./persistent-bindings.types.js";
export declare function resolveConfiguredAcpBindingSpecBySessionKey(params: {
    cfg: ArenConfig;
    sessionKey: string;
}): ConfiguredAcpBindingSpec | null;
export declare function resolveConfiguredAcpBindingRecord(params: {
    cfg: ArenConfig;
    channel: string;
    accountId: string;
    conversationId: string;
    parentConversationId?: string;
}): ResolvedConfiguredAcpBinding | null;
