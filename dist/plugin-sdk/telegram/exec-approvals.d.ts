import type { ReplyPayload } from "../auto-reply/types.js";
import type { ArenConfig } from "../config/config.js";
import type { TelegramExecApprovalConfig } from "../config/types.telegram.js";
export declare function resolveTelegramExecApprovalConfig(params: {
    cfg: ArenConfig;
    accountId?: string | null;
}): TelegramExecApprovalConfig | undefined;
export declare function getTelegramExecApprovalApprovers(params: {
    cfg: ArenConfig;
    accountId?: string | null;
}): string[];
export declare function isTelegramExecApprovalClientEnabled(params: {
    cfg: ArenConfig;
    accountId?: string | null;
}): boolean;
export declare function isTelegramExecApprovalApprover(params: {
    cfg: ArenConfig;
    accountId?: string | null;
    senderId?: string | null;
}): boolean;
export declare function resolveTelegramExecApprovalTarget(params: {
    cfg: ArenConfig;
    accountId?: string | null;
}): "dm" | "channel" | "both";
export declare function shouldInjectTelegramExecApprovalButtons(params: {
    cfg: ArenConfig;
    accountId?: string | null;
    to: string;
}): boolean;
export declare function shouldEnableTelegramExecApprovalButtons(params: {
    cfg: ArenConfig;
    accountId?: string | null;
    to: string;
}): boolean;
export declare function shouldSuppressLocalTelegramExecApprovalPrompt(params: {
    cfg: ArenConfig;
    accountId?: string | null;
    payload: ReplyPayload;
}): boolean;
