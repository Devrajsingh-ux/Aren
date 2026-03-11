import type { ArenConfig } from "../../config/config.js";
export declare function resolveAuthorizedWhatsAppOutboundTarget(params: {
    cfg: ArenConfig;
    chatJid: string;
    accountId?: string;
    actionLabel: string;
}): {
    to: string;
    accountId: string;
};
