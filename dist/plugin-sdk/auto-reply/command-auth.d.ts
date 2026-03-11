import type { ChannelId } from "../channels/plugins/types.js";
import type { ArenConfig } from "../config/config.js";
import type { MsgContext } from "./templating.js";
export type CommandAuthorization = {
    providerId?: ChannelId;
    ownerList: string[];
    senderId?: string;
    senderIsOwner: boolean;
    isAuthorizedSender: boolean;
    from?: string;
    to?: string;
};
export declare function resolveCommandAuthorization(params: {
    ctx: MsgContext;
    cfg: ArenConfig;
    commandAuthorized: boolean;
}): CommandAuthorization;
