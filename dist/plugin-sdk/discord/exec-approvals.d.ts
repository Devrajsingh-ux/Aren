import type { ReplyPayload } from "../auto-reply/types.js";
import type { ArenConfig } from "../config/config.js";
export declare function isDiscordExecApprovalClientEnabled(params: {
    cfg: ArenConfig;
    accountId?: string | null;
}): boolean;
export declare function shouldSuppressLocalDiscordExecApprovalPrompt(params: {
    cfg: ArenConfig;
    accountId?: string | null;
    payload: ReplyPayload;
}): boolean;
